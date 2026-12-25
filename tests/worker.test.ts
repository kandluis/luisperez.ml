import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import worker, { prefersMarkdown, resolveMarkdownAssetPath } from '../worker/index';

const DIST_DIR = path.resolve('dist');

function createStaticAssetsFetcher(): Fetcher {
  return {
    async fetch(input: RequestInfo | URL): Promise<Response> {
      const req = input instanceof Request ? input : new Request(input);
      const url = new URL(req.url);
      const pathname = decodeURIComponent(url.pathname);
      const clean = pathname.replace(/^\/+/, '');

      const candidates = [
        path.join(DIST_DIR, clean),
        path.join(DIST_DIR, clean, 'index.html'),
      ];

      for (const candidate of candidates) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          const data = fs.readFileSync(candidate);
          let contentType = 'application/octet-stream';
          if (candidate.endsWith('.html')) contentType = 'text/html; charset=utf-8';
          else if (candidate.endsWith('.md')) contentType = 'text/markdown; charset=utf-8';
          else if (candidate.endsWith('.json')) contentType = 'application/json; charset=utf-8';
          else if (candidate.endsWith('.txt')) contentType = 'text/plain; charset=utf-8';
          else if (candidate.endsWith('.bib')) contentType = 'application/x-bibtex; charset=utf-8';
          return new Response(req.method === 'HEAD' ? null : data, {
            status: 200,
            headers: { 'Content-Type': contentType },
          });
        }
      }

      return new Response('Not Found', { status: 404 });
    },
  } as unknown as Fetcher;
}

const mockEnv = { ASSETS: createStaticAssetsFetcher() } as Env;
const mockCtx = {
  waitUntil() {},
  passThroughOnException() {},
} as unknown as ExecutionContext;

describe('Accept: text/markdown negotiation logic', () => {
  it('prefers Markdown only when explicitly requested with >= HTML quality', () => {
    expect(prefersMarkdown('text/markdown')).toBe(true);
    expect(prefersMarkdown('text/markdown, text/html;q=0.5')).toBe(true);
    expect(prefersMarkdown('text/markdown;q=0.9, text/html;q=0.9')).toBe(true);
    expect(prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8')).toBe(false);
    expect(prefersMarkdown('text/html, text/markdown;q=0.5')).toBe(false);
    expect(prefersMarkdown('*/*')).toBe(false);
    expect(prefersMarkdown(null)).toBe(false);
    expect(prefersMarkdown('text/html', new URLSearchParams('format=md'))).toBe(true);
  });

  it('maps human routes to pre-built Markdown mirrors', () => {
    expect(resolveMarkdownAssetPath('/')).toBe('/index.md');
    expect(resolveMarkdownAssetPath('/experience')).toBe('/experience.md');
    expect(resolveMarkdownAssetPath('/experience/')).toBe('/experience.md');
    expect(resolveMarkdownAssetPath('/publications/')).toBe('/publications.md');
    expect(resolveMarkdownAssetPath('/publication/2021-10-26-eta-prediction')).toBe(
      '/publication/2021-10-26-eta-prediction.md',
    );
    expect(resolveMarkdownAssetPath('/teaching/comp285-algorithms/')).toBe('/teaching/comp285-algorithms.md');
    expect(resolveMarkdownAssetPath('/sitemap/')).toBe('/llms.txt');
  });
});

describe('Cloudflare Worker HTML, Markdown, and Redirect routing', () => {
  it('serves HTML with agent-discovery headers for normal browsers', async () => {
    const res = await worker.fetch(
      new Request('https://luisperez.me/', {
        headers: { Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
      }),
      mockEnv,
      mockCtx,
    );
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toContain('text/html');
    expect(res.headers.get('Vary')).toContain('Accept');
    expect(res.headers.get('Content-Signal')).toContain('ai-input=yes');
    expect(res.headers.get('Link')).toContain('/llms.txt');
    const html = await res.text();
    expect(html).toContain('Luis Perez');
  });

  it('serves pristine Markdown with x-markdown-tokens when Accept: text/markdown is sent', async () => {
    const res = await worker.fetch(
      new Request('https://luisperez.me/publication/2021-10-26-eta-prediction', {
        headers: { Accept: 'text/markdown' },
      }),
      mockEnv,
      mockCtx,
    );
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toBe('text/markdown; charset=utf-8');
    expect(res.headers.get('Vary')).toBe('Accept');
    expect(Number(res.headers.get('x-markdown-tokens'))).toBeGreaterThan(100);
    const md = await res.text();
    expect(md).toContain('# ETA Prediction with Graph Neural Networks in Google Maps');
    expect(md).toContain('@inproceedings{derrow2021eta');
  });

  it('serves 200 OK directly for extensionless legacy publication permalinks', async () => {
    const res = await worker.fetch(
      new Request('https://luisperez.me/publication/2019-09-09-procella', {
        headers: { Accept: 'text/html' },
      }),
      mockEnv,
      mockCtx,
    );
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain('Procella: Unifying serving and analytical data at YouTube');
  });

  it('issues 301 redirects for legacy Jekyll URLs', async () => {
    const cases: Array<[string, string]> = [
      ['/bio/', 'https://luisperez.me/'],
      ['/bio.html', 'https://luisperez.me/'],
      ['/portfolio/', 'https://luisperez.me/experience/'],
      ['/publication/2014-spring-teaching-1', 'https://luisperez.me/teaching/comp285-algorithms/'],
      ['/year-archive/', 'https://luisperez.me/publications/'],
    ];

    for (const [from, expectedLocation] of cases) {
      const res = await worker.fetch(new Request(`https://luisperez.me${from}`), mockEnv, mockCtx);
      expect(res.status).toBe(301);
      expect(res.headers.get('Location')).toBe(expectedLocation);
    }

    const wwwRes = await worker.fetch(new Request('https://www.luisperez.me/publications/'), mockEnv, mockCtx);
    expect(wwwRes.status).toBe(301);
    expect(wwwRes.headers.get('Location')).toBe('https://luisperez.me/publications/');
  });
});

describe('Read-only MCP Streamable HTTP Server (/mcp)', () => {
  async function rpc(payload: unknown) {
    const res = await worker.fetch(
      new Request('https://luisperez.me/mcp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      }),
      mockEnv,
      mockCtx,
    );
    return { status: res.status, headers: res.headers, json: res.status === 202 ? null : await res.json() };
  }

  it('serves GET discovery metadata and OPTIONS CORS preflight', async () => {
    const getRes = await worker.fetch(new Request('https://luisperez.me/mcp'), mockEnv, mockCtx);
    expect(getRes.status).toBe(200);
    const info = (await getRes.json()) as { name: string; tools: unknown[] };
    expect(info.name).toBe('luisperez-me');
    expect(info.tools.length).toBe(6);

    const optRes = await worker.fetch(
      new Request('https://luisperez.me/mcp', { method: 'OPTIONS' }),
      mockEnv,
      mockCtx,
    );
    expect(optRes.status).toBe(204);
    expect(optRes.headers.get('Access-Control-Allow-Origin')).toBe('*');
  });

  it('completes initialize, notifications/initialized, ping, and tools/list', async () => {
    const init = await rpc({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-03-26', clientInfo: { name: 'vitest', version: '1.0' } },
    });
    expect(init.status).toBe(200);
    expect(init.json.result.protocolVersion).toBe('2025-03-26');
    expect(init.json.result.serverInfo.name).toBe('luisperez-me');

    const notif = await rpc({ jsonrpc: '2.0', method: 'notifications/initialized' });
    expect(notif.status).toBe(202);

    const ping = await rpc({ jsonrpc: '2.0', id: 2, method: 'ping' });
    expect(ping.json.result).toEqual({});

    const list = await rpc({ jsonrpc: '2.0', id: 3, method: 'tools/list', params: {} });
    const names = list.json.result.tools.map((t: { name: string }) => t.name);
    expect(names).toEqual([
      'get_profile',
      'get_experience',
      'search_publications',
      'get_publication',
      'get_teaching',
      'get_full_dossier',
    ]);
  });

  it('executes every read-only MCP tool accurately', async () => {
    const profileRes = await rpc({
      jsonrpc: '2.0',
      id: 10,
      method: 'tools/call',
      params: { name: 'get_profile', arguments: {} },
    });
    expect(profileRes.json.result.isError).toBe(false);
    expect(profileRes.json.result.content[0].text).toContain('Waymo');

    const expRes = await rpc({
      jsonrpc: '2.0',
      id: 11,
      method: 'tools/call',
      params: { name: 'get_experience', arguments: { company: 'DeepMind' } },
    });
    const expData = JSON.parse(expRes.json.result.content[0].text);
    expect(expData.count).toBe(1);
    expect(expData.experience[0].company).toBe('DeepMind');

    const searchRes = await rpc({
      jsonrpc: '2.0',
      id: 12,
      method: 'tools/call',
      params: { name: 'search_publications', arguments: { venue: 'VLDB' } },
    });
    const searchData = JSON.parse(searchRes.json.result.content[0].text);
    expect(searchData.count).toBe(1);
    expect(searchData.totalPublications).toBe(10);
    expect(searchData.publications[0].slug).toBe('2019-09-09-procella');

    const rJournalRes = await rpc({
      jsonrpc: '2.0',
      id: 121,
      method: 'tools/call',
      params: { name: 'get_publication', arguments: { slug: '2022-12-01-making-provenance-work-for-you' } },
    });
    const rJournalData = JSON.parse(rJournalRes.json.result.content[0].text);
    expect(rJournalData.doi).toBe('10.32614/RJ-2023-003');
    expect(rJournalData.venue).toContain('R Journal');

    const pubRes = await rpc({
      jsonrpc: '2.0',
      id: 13,
      method: 'tools/call',
      params: { name: 'get_publication', arguments: { slug: '2021-10-26-eta-prediction' } },
    });
    const pubData = JSON.parse(pubRes.json.result.content[0].text);
    expect(pubData.doi).toBe('10.1145/3459637.3481916');
    expect(pubData.bibtex).toContain('derrow2021eta');

    const missingPub = await rpc({
      jsonrpc: '2.0',
      id: 14,
      method: 'tools/call',
      params: { name: 'get_publication', arguments: { slug: 'non-existent' } },
    });
    expect(missingPub.json.result.isError).toBe(true);

    const teachingRes = await rpc({
      jsonrpc: '2.0',
      id: 15,
      method: 'tools/call',
      params: { name: 'get_teaching', arguments: {} },
    });
    expect(teachingRes.json.result.content[0].text).toContain('COMP285');

    const dossierRes = await rpc({
      jsonrpc: '2.0',
      id: 16,
      method: 'tools/call',
      params: { name: 'get_full_dossier', arguments: {} },
    });
    expect(dossierRes.json.result.content[0].text).toContain('llms-full.txt');
  });

  it('lists and reads all MCP resources and handles errors gracefully', async () => {
    const listRes = await rpc({ jsonrpc: '2.0', id: 20, method: 'resources/list', params: {} });
    expect(listRes.json.result.resources.length).toBe(5);

    const readRes = await rpc({
      jsonrpc: '2.0',
      id: 21,
      method: 'resources/read',
      params: { uri: 'luisperez://publications.bib' },
    });
    expect(readRes.json.result.contents[0].mimeType).toBe('application/x-bibtex');
    expect(readRes.json.result.contents[0].text).toContain('@inproceedings{derrow2021eta');

    const unknownMethod = await rpc({ jsonrpc: '2.0', id: 22, method: 'does/not/exist' });
    expect(unknownMethod.json.error.code).toBe(-32601);

    const badJsonRes = await worker.fetch(
      new Request('https://luisperez.me/mcp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{invalid-json',
      }),
      mockEnv,
      mockCtx,
    );
    expect(badJsonRes.status).toBe(400);
    const badJson = (await badJsonRes.json()) as { error: { code: number } };
    expect(badJson.error.code).toBe(-32700);
  });
});
