export interface JsonRpcRequest {
  jsonrpc: '2.0';
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcResponse {
  jsonrpc: '2.0';
  id: string | number | null;
  result?: unknown;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

interface PublicationRecord {
  slug: string;
  title: string;
  authors: string[];
  etAl: boolean;
  authorsFormatted: string;
  date: string;
  year: number;
  venue: string;
  venueFull: string;
  venueType: string;
  featured: boolean;
  impactNote: string | null;
  tags: string[];
  excerpt: string;
  abstract: string;
  canonicalUrl: string;
  markdownUrl: string;
  paperUrl: string | null;
  pdfUrl: string | null;
  codeUrl: string | null;
  dblpUrl: string | null;
  doi: string | null;
  arxivId: string | null;
  citation: string;
  bibtexKey: string;
  bibtex: string;
}

interface PublicationsPayload {
  author: string;
  url: string;
  googleScholar?: string;
  count: number;
  publications: PublicationRecord[];
}

interface SiteSnapshotPayload {
  site: Record<string, unknown>;
  profile: Record<string, unknown>;
  experience: Array<{
    id: string;
    company: string;
    role: string;
    periodLabel: string;
    summary: string;
    highlights: string[];
    technologies?: string[];
  }>;
  education: Array<Record<string, unknown>>;
  skills: Array<Record<string, unknown>>;
  teaching: Array<Record<string, unknown>>;
}

const SUPPORTED_PROTOCOL_VERSIONS = ['2025-03-26', '2024-11-05'] as const;
const SERVER_INFO = {
  name: 'luisperez-me',
  version: '2.0.0',
};

const MCP_TOOLS = [
  {
    name: 'get_profile',
    description:
      'Retrieve Luis Perez biography, current Waymo role, impact metrics, operating principles, education, skills, and verified social/academic links.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'get_experience',
    description:
      'Retrieve Luis Perez work experience (Waymo, Meta AI, NC A&T, DeepMind, Google, Okta, Harvard), optionally filtered by company or keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        company: {
          type: 'string',
          description: 'Optional company name filter (e.g., "Waymo", "DeepMind", "Meta", "Google").',
        },
        keyword: {
          type: 'string',
          description: 'Optional keyword filter matching role, highlights, or technologies.',
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'search_publications',
    description:
      'Search and filter Luis Perez research publications by keyword, venue, tag, year, or featured status.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Free-text query matching title, abstract, authors, venue, or tags.',
        },
        venue: {
          type: 'string',
          description: 'Filter by venue substring (e.g., "CIKM", "VLDB", "arXiv", "MDPI").',
        },
        tag: {
          type: 'string',
          description: 'Filter by topic tag (e.g., "Graph Neural Networks", "Distributed Systems").',
        },
        year: {
          type: 'integer',
          description: 'Filter by exact publication year (e.g., 2021).',
        },
        featuredOnly: {
          type: 'boolean',
          description: 'When true, return only featured flagship publications.',
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'get_publication',
    description:
      'Fetch complete metadata, full abstract, DOI/arXiv ID, PDF URL, and BibTeX entry for a specific publication by slug.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: {
          type: 'string',
          description: 'Publication slug (e.g., "2021-10-26-eta-prediction", "2019-09-09-procella").',
        },
      },
      required: ['slug'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'get_teaching',
    description:
      'Retrieve Luis Perez university teaching background, including COMP285: Algorithm Foundations for AI and Cybersecurity at North Carolina A&T.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'get_full_dossier',
    description:
      'Return the complete single-document Markdown dossier of luisperez.me (identical to /llms-full.txt).',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
] as const;

const MCP_RESOURCES = [
  {
    uri: 'luisperez://llms.txt',
    name: 'llms.txt',
    description: 'Curated Markdown discovery index of luisperez.me',
    mimeType: 'text/markdown',
    assetPath: '/llms.txt',
  },
  {
    uri: 'luisperez://llms-full.txt',
    name: 'llms-full.txt',
    description: 'Complete single-file Markdown dossier of Luis Perez profile, CV, papers, and teaching',
    mimeType: 'text/markdown',
    assetPath: '/llms-full.txt',
  },
  {
    uri: 'luisperez://resume.json',
    name: 'resume.json',
    description: 'Structured JSON Resume v1 document',
    mimeType: 'application/json',
    assetPath: '/resume.json',
  },
  {
    uri: 'luisperez://publications.json',
    name: 'publications.json',
    description: 'Structured JSON catalog of all publications with abstracts and BibTeX',
    mimeType: 'application/json',
    assetPath: '/publications.json',
  },
  {
    uri: 'luisperez://publications.bib',
    name: 'publications.bib',
    description: 'Complete BibTeX bibliography file',
    mimeType: 'application/x-bibtex',
    assetPath: '/publications.bib',
  },
] as const;

export const MCP_CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version',
  'Access-Control-Max-Age': '86400',
};

async function fetchAssetText(assets: Fetcher, origin: string, path: string): Promise<string> {
  const res = await assets.fetch(new Request(new URL(path, origin).toString()));
  if (!res.ok) {
    throw new Error(`Missing static asset ${path} (HTTP ${res.status})`);
  }
  return await res.text();
}

async function fetchAssetJson<T>(assets: Fetcher, origin: string, path: string): Promise<T> {
  const text = await fetchAssetText(assets, origin, path);
  return JSON.parse(text) as T;
}

function makeTextResult(payload: unknown, isError = false) {
  const text = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2);
  return {
    content: [{ type: 'text', text }],
    isError,
  };
}

async function executeToolCall(
  name: string,
  args: Record<string, unknown>,
  assets: Fetcher,
  origin: string,
) {
  switch (name) {
    case 'get_profile': {
      const snapshot = await fetchAssetJson<SiteSnapshotPayload>(assets, origin, '/data/site-snapshot.json');
      return makeTextResult({
        site: snapshot.site,
        profile: snapshot.profile,
        education: snapshot.education,
        skills: snapshot.skills,
      });
    }

    case 'get_experience': {
      const snapshot = await fetchAssetJson<SiteSnapshotPayload>(assets, origin, '/data/site-snapshot.json');
      const companyFilter = typeof args.company === 'string' ? args.company.trim().toLowerCase() : '';
      const keywordFilter = typeof args.keyword === 'string' ? args.keyword.trim().toLowerCase() : '';

      const filtered = snapshot.experience.filter((item) => {
        if (companyFilter && !item.company.toLowerCase().includes(companyFilter)) {
          return false;
        }
        if (keywordFilter) {
          const haystack = [
            item.company,
            item.role,
            item.summary,
            ...item.highlights,
            ...(item.technologies ?? []),
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(keywordFilter)) {
            return false;
          }
        }
        return true;
      });

      return makeTextResult({
        count: filtered.length,
        experience: filtered,
      });
    }

    case 'search_publications': {
      const data = await fetchAssetJson<PublicationsPayload>(assets, origin, '/publications.json');
      const query = typeof args.query === 'string' ? args.query.trim().toLowerCase() : '';
      const venue = typeof args.venue === 'string' ? args.venue.trim().toLowerCase() : '';
      const tag = typeof args.tag === 'string' ? args.tag.trim().toLowerCase() : '';
      const year = typeof args.year === 'number' ? args.year : undefined;
      const featuredOnly = args.featuredOnly === true;

      const matches = data.publications.filter((pub) => {
        if (featuredOnly && !pub.featured) return false;
        if (year !== undefined && pub.year !== year) return false;
        if (venue && !`${pub.venue} ${pub.venueFull}`.toLowerCase().includes(venue)) return false;
        if (tag && !pub.tags.some((t) => t.toLowerCase().includes(tag))) return false;
        if (query) {
          const haystack = [
            pub.title,
            pub.venue,
            pub.venueFull,
            pub.excerpt,
            pub.abstract,
            ...pub.authors,
            ...pub.tags,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      });

      return makeTextResult({
        count: matches.length,
        totalPublications: data.count,
        publications: matches.map((p) => ({
          slug: p.slug,
          title: p.title,
          authors: p.authorsFormatted,
          date: p.date,
          venue: p.venue,
          featured: p.featured,
          impactNote: p.impactNote,
          tags: p.tags,
          excerpt: p.excerpt,
          canonicalUrl: p.canonicalUrl,
          paperUrl: p.paperUrl,
          pdfUrl: p.pdfUrl,
        })),
      });
    }

    case 'get_publication': {
      const slug = typeof args.slug === 'string' ? args.slug.trim() : '';
      if (!slug) {
        return makeTextResult('Missing required string argument: "slug".', true);
      }
      const data = await fetchAssetJson<PublicationsPayload>(assets, origin, '/publications.json');
      const found = data.publications.find((p) => p.slug === slug);
      if (!found) {
        return makeTextResult(
          `Publication "${slug}" not found. Available slugs: ${data.publications.map((p) => p.slug).join(', ')}`,
          true,
        );
      }
      return makeTextResult(found);
    }

    case 'get_teaching': {
      const snapshot = await fetchAssetJson<SiteSnapshotPayload>(assets, origin, '/data/site-snapshot.json');
      return makeTextResult({
        count: snapshot.teaching.length,
        courses: snapshot.teaching,
      });
    }

    case 'get_full_dossier': {
      const dossier = await fetchAssetText(assets, origin, '/llms-full.txt');
      return makeTextResult(dossier);
    }

    default:
      return makeTextResult(`Unknown tool "${name}". Call tools/list to discover supported tools.`, true);
  }
}

async function processRpcMessage(
  msg: JsonRpcRequest,
  assets: Fetcher,
  origin: string,
): Promise<JsonRpcResponse | null> {
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return {
      jsonrpc: '2.0',
      id: msg && typeof msg === 'object' && 'id' in msg ? (msg.id ?? null) : null,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request' },
    };
  }

  const isNotification = msg.id === undefined;
  const id = msg.id ?? null;
  const params = (msg.params && typeof msg.params === 'object' ? msg.params : {}) as Record<string, unknown>;

  if (msg.method === 'notifications/initialized' || msg.method === 'notifications/cancelled') {
    return null;
  }

  if (msg.method === 'initialize') {
    const requestedVersion = typeof params.protocolVersion === 'string' ? params.protocolVersion : '';
    const protocolVersion = (SUPPORTED_PROTOCOL_VERSIONS as readonly string[]).includes(requestedVersion)
      ? requestedVersion
      : SUPPORTED_PROTOCOL_VERSIONS[0];

    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
        instructions:
          'Read-only MCP server for Luis Perez (luisperez.me). Use tools to query career experience, research publications (including BibTeX), teaching materials, or fetch the full Markdown dossier.',
      },
    };
  }

  if (msg.method === 'ping') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  if (msg.method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: { tools: MCP_TOOLS },
    };
  }

  if (msg.method === 'tools/call') {
    const toolName = typeof params.name === 'string' ? params.name : '';
    const toolArgs =
      params.arguments && typeof params.arguments === 'object'
        ? (params.arguments as Record<string, unknown>)
        : {};

    if (!toolName) {
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: 'Missing required parameter: name' },
      };
    }

    const result = await executeToolCall(toolName, toolArgs, assets, origin);
    return { jsonrpc: '2.0', id, result };
  }

  if (msg.method === 'resources/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        resources: MCP_RESOURCES.map(({ uri, name, description, mimeType }) => ({
          uri,
          name,
          description,
          mimeType,
        })),
      },
    };
  }

  if (msg.method === 'resources/read') {
    const uri = typeof params.uri === 'string' ? params.uri : '';
    const resource = MCP_RESOURCES.find((r) => r.uri === uri);
    if (!resource) {
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: `Unknown resource URI: ${uri}` },
      };
    }
    const text = await fetchAssetText(assets, origin, resource.assetPath);
    return {
      jsonrpc: '2.0',
      id,
      result: {
        contents: [
          {
            uri: resource.uri,
            mimeType: resource.mimeType,
            text,
          },
        ],
      },
    };
  }

  if (isNotification) {
    return null;
  }

  return {
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${msg.method}` },
  };
}

export async function handleMcpRequest(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: MCP_CORS_HEADERS });
  }

  if (request.method === 'GET') {
    const discovery = {
      name: SERVER_INFO.name,
      version: SERVER_INFO.version,
      transport: 'streamable-http',
      protocolVersions: SUPPORTED_PROTOCOL_VERSIONS,
      endpoint: `${url.origin}/mcp`,
      authentication: 'none (public read-only)',
      tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
      resources: MCP_RESOURCES.map((r) => ({ uri: r.uri, mimeType: r.mimeType, description: r.description })),
      example: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: { jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} },
      },
      serverCard: `${url.origin}/.well-known/mcp/server-card.json`,
      agentCard: `${url.origin}/.well-known/agent-card.json`,
    };
    return new Response(JSON.stringify(discovery, null, 2) + '\n', {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Signal': 'ai-train=yes, search=yes, ai-input=yes',
        ...MCP_CORS_HEADERS,
      },
    });
  }

  if (request.method !== 'POST') {
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: `HTTP method ${request.method} not allowed; use POST or GET` },
      }),
      {
        status: 405,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          Allow: 'POST, GET, OPTIONS',
          ...MCP_CORS_HEADERS,
        },
      },
    );
  }

  const contentLength = Number.parseInt(request.headers.get('Content-Length') || '0', 10);
  if (contentLength > 65_536) {
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: 'Payload too large (max 64KB)' },
      }),
      {
        status: 413,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...MCP_CORS_HEADERS },
      },
    );
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 65_536) {
      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id: null,
          error: { code: -32600, message: 'Payload too large (max 64KB)' },
        }),
        {
          status: 413,
          headers: { 'Content-Type': 'application/json; charset=utf-8', ...MCP_CORS_HEADERS },
        },
      );
    }
    body = JSON.parse(raw);
  } catch {
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: request body must be valid JSON' },
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...MCP_CORS_HEADERS },
      },
    );
  }

  try {
    if (Array.isArray(body)) {
      if (body.length === 0) {
        return new Response(
          JSON.stringify({
            jsonrpc: '2.0',
            id: null,
            error: { code: -32600, message: 'Invalid Request: empty JSON-RPC batch' },
          }),
          {
            status: 400,
            headers: { 'Content-Type': 'application/json; charset=utf-8', ...MCP_CORS_HEADERS },
          },
        );
      }

      const responses: JsonRpcResponse[] = [];
      for (const item of body) {
        const res = await processRpcMessage(item as JsonRpcRequest, env.ASSETS, url.origin);
        if (res !== null) responses.push(res);
      }

      if (responses.length === 0) {
        return new Response(null, { status: 202, headers: MCP_CORS_HEADERS });
      }

      return new Response(JSON.stringify(responses), {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Signal': 'ai-train=yes, search=yes, ai-input=yes',
          ...MCP_CORS_HEADERS,
        },
      });
    }

    const reqMsg = body as JsonRpcRequest;
    console.log(
      JSON.stringify({
        event: 'mcp_request',
        method: typeof reqMsg?.method === 'string' ? reqMsg.method : 'unknown',
      }),
    );

    const response = await processRpcMessage(reqMsg, env.ASSETS, url.origin);
    if (response === null) {
      return new Response(null, { status: 202, headers: MCP_CORS_HEADERS });
    }

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Signal': 'ai-train=yes, search=yes, ai-input=yes',
        ...MCP_CORS_HEADERS,
      },
    });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'mcp_error',
        error: err instanceof Error ? err.message : String(err),
      }),
    );
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32603, message: 'Internal server error' },
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...MCP_CORS_HEADERS },
      },
    );
  }
}
