import { handleMcpRequest } from './mcp';

const CONTENT_SIGNAL_VALUE = 'ai-train=yes, search=yes, ai-input=yes';
const DISCOVERY_LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/markdown"',
  '</.well-known/agent-card.json>; rel="agent-card"; type="application/json"',
  '</mcp>; rel="mcp-server"',
].join(', ');

const LEGACY_REDIRECTS: Record<string, string> = {
  '/bio': '/',
  '/bio/': '/',
  '/bio.html': '/',
  '/portfolio': '/experience/',
  '/portfolio/': '/experience/',
  '/publication/2014-spring-teaching-1': '/teaching/comp285-algorithms/',
  '/publication/2014-spring-teaching-1/': '/teaching/comp285-algorithms/',
  '/year-archive': '/publications/',
  '/year-archive/': '/publications/',
  '/wordpress/blog-posts': '/publications/',
  '/wordpress/blog-posts/': '/publications/',
  '/categories': '/publications/',
  '/categories/': '/publications/',
  '/tags': '/publications/',
  '/tags/': '/publications/',
  '/page-archive': '/sitemap/',
  '/page-archive/': '/sitemap/',
  '/collection-archive': '/sitemap/',
  '/collection-archive/': '/sitemap/',
};

/**
 * Determine whether the incoming HTTP request explicitly prefers Markdown over HTML.
 * Follows RFC 9110 Accept quality weights so normal browser requests (`text/html, *\/*`)
 * always receive HTML while AI agents sending `Accept: text/markdown` receive Markdown.
 */
export function prefersMarkdown(acceptHeader: string | null, searchParams?: URLSearchParams): boolean {
  if (searchParams?.get('format')?.toLowerCase() === 'md') {
    return true;
  }
  if (!acceptHeader) {
    return false;
  }

  let markdownQ = -1;
  let htmlQ = -1;

  for (const part of acceptHeader.split(',')) {
    const segments = part
      .trim()
      .split(';')
      .map((s) => s.trim());
    const mediaType = segments[0]?.toLowerCase();
    if (!mediaType) continue;

    let q = 1;
    for (const param of segments.slice(1)) {
      if (param.toLowerCase().startsWith('q=')) {
        const parsed = Number.parseFloat(param.slice(2));
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }

    if (mediaType === 'text/markdown' || mediaType === 'text/x-markdown') {
      markdownQ = Math.max(markdownQ, q);
    } else if (mediaType === 'text/html') {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return markdownQ > 0 && markdownQ >= htmlQ;
}

/**
 * Map a human-facing page path to its statically generated Markdown mirror path.
 */
export function resolveMarkdownAssetPath(pathname: string): string | null {
  if (pathname.endsWith('.md')) {
    return pathname;
  }

  const trimmed = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  if (trimmed === '' || trimmed === '/') return '/index.md';
  if (trimmed === '/experience') return '/experience.md';
  if (trimmed === '/publications') return '/publications.md';
  if (trimmed === '/teaching') return '/teaching.md';
  if (trimmed === '/terms') return '/terms.md';
  if (trimmed === '/sitemap') return '/llms.txt';

  if (trimmed.startsWith('/publication/') && trimmed.length > '/publication/'.length) {
    return `${trimmed}.md`;
  }

  if (trimmed.startsWith('/teaching/') && trimmed.length > '/teaching/'.length) {
    return `${trimmed}.md`;
  }

  return null;
}

function estimateMarkdownTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 4));
}

function withDiscoveryHeaders(response: Response, extra?: Record<string, string>): Response {
  const headers = new Headers(response.headers);
  headers.set('Content-Signal', CONTENT_SIGNAL_VALUE);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  const existingVary = headers.get('Vary');
  if (!existingVary) {
    headers.set('Vary', 'Accept');
  } else if (!existingVary.toLowerCase().includes('accept')) {
    headers.set('Vary', `${existingVary}, Accept`);
  }

  if (!headers.has('Link')) {
    headers.set('Link', DISCOVERY_LINK_HEADER);
  }

  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      headers.set(k, v);
    }
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: Env, _ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const { pathname, searchParams } = url;

    // 0. Canonicalize www.luisperez.me -> luisperez.me
    if (url.hostname === 'www.luisperez.me') {
      url.hostname = 'luisperez.me';
      return Response.redirect(url.toString(), 301);
    }

    // 1. Read-only Model Context Protocol (MCP) Streamable HTTP endpoint
    if (pathname === '/mcp' || pathname === '/mcp/') {
      return handleMcpRequest(request, env);
    }

    // 2. Permanent 301 redirects for legacy Jekyll URLs
    const redirectTarget = LEGACY_REDIRECTS[pathname];
    if (redirectTarget) {
      return Response.redirect(new URL(redirectTarget, url.origin).toString(), 301);
    }

    // 3. HTTP Content Negotiation: serve canonical Markdown mirror for agents
    if ((request.method === 'GET' || request.method === 'HEAD') && prefersMarkdown(request.headers.get('Accept'), searchParams)) {
      const mdPath = resolveMarkdownAssetPath(pathname);
      if (mdPath) {
        const mdUrl = new URL(mdPath, url.origin);
        const mdAsset = await env.ASSETS.fetch(new Request(mdUrl.toString(), { method: 'GET' }));
        if (mdAsset.ok) {
          const text = await mdAsset.text();
          const tokenCount = estimateMarkdownTokens(text);
          console.log(
            JSON.stringify({
              event: 'markdown_negotiated',
              path: pathname,
              resolved: mdPath,
              tokens: tokenCount,
            }),
          );

          return new Response(request.method === 'HEAD' ? null : text, {
            status: 200,
            headers: {
              'Content-Type': 'text/markdown; charset=utf-8',
              'Vary': 'Accept',
              'Content-Signal': CONTENT_SIGNAL_VALUE,
              'x-markdown-tokens': String(tokenCount),
              'Link': DISCOVERY_LINK_HEADER,
              'Access-Control-Allow-Origin': '*',
              'X-Content-Type-Options': 'nosniff',
            },
          });
        }
      }
    }

    // 4. Direct 200 OK for legacy extensionless /publication/<slug> HTML routes (avoid redirect hops for Scholar & bots)
    if (
      (request.method === 'GET' || request.method === 'HEAD') &&
      pathname.startsWith('/publication/') &&
      !pathname.endsWith('/') &&
      !pathname.endsWith('.md')
    ) {
      const dirAsset = await env.ASSETS.fetch(
        new Request(new URL(`${pathname}/`, url.origin).toString(), { method: request.method }),
      );
      if (dirAsset.ok) {
        return withDiscoveryHeaders(dirAsset);
      }
    }

    // 5. Fallback to static assets with agent-discovery headers on HTML responses
    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = assetResponse.headers.get('Content-Type') || '';
    if (contentType.includes('text/html')) {
      return withDiscoveryHeaders(assetResponse);
    }
    return assetResponse;
  },
} satisfies ExportedHandler<Env>;
