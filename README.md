# luisperez.me — Luis Perez

Personal website, CV, research archive, and AI-agent interface for **Luis Perez** — Senior Staff / Principal Engineer & formal Tech Lead at Waymo (previously Meta AI, DeepMind, and Google; Visiting Faculty at North Carolina A&T).

Built with **Astro 7**, **Tailwind CSS v4**, and **Cloudflare Workers Static Assets** so both humans and autonomous AI agents get a fast, complete, zero-drift representation of all biographical, career, teaching, and publication details.

See **[ARCHITECTURE.md](./ARCHITECTURE.md)** for full system diagrams, machine/agent protocol specifications, and the legacy link-preservation map.

---

## Key Capabilities

- **Human UX:** Warm, human-first single-column editorial landing page (`/`), dark/light mode, printable CV (`/experience/`), interactive search/filter archive of 10 publications with 1-click BibTeX copy (`/publications/`), and a compact header `md` toggle for inspecting the plain Markdown view in-page.
- **AI-Agent & Crawler Layer (Single Source of Truth):**
  - **Markdown Content Negotiation:** Request any page with `Accept: text/markdown` (or append `.md` / `?format=md`) for clean, token-efficient Markdown with `Vary: Accept`, `Content-Signal`, and `x-markdown-tokens` headers.
  - **LLMs Index & Full Dossier:** [`/llms.txt`](https://luisperez.me/llms.txt) and [`/llms-full.txt`](https://luisperez.me/llms-full.txt).
  - **Structured Data:** [`/resume.json`](https://luisperez.me/resume.json) (JSON Resume v1), [`/publications.json`](https://luisperez.me/publications.json), [`/publications.bib`](https://luisperez.me/publications.bib), Schema.org JSON-LD (`ProfilePage`, `Person`, `ScholarlyArticle`, `Course`), and Google Scholar `citation_*` meta tags.
  - **Agent Protocols:** Read-only Streamable HTTP **MCP server** at `/mcp`, **A2A Agent Card** at `/.well-known/agent-card.json`, **MCP Server Card** at `/.well-known/mcp/server-card.json`, and progressive-enhancement **WebMCP** hooks.

---

## Quickstart

Requires **Node.js >= 22** and `npm`.

```bash
# 1. Install dependencies
npm install

# 2. Start Astro local dev server (hot reload for UI/content)
npm run dev

# 3. Build & preview the full Cloudflare Worker + static site locally
#    (includes Accept: text/markdown negotiation, 301 redirects, and /mcp)
npm run dev:worker
```

### Verification & Testing

Run the full verification suite (Astro + Worker TypeScript checks, production static build, 1,000+ link/schema/asset assertions, and Vitest Worker & MCP integration tests):

```bash
npm run verify
```

### Testing Agent Endpoints Locally (`npm run dev:worker`)

```bash
# Negotiate Markdown on any URL
curl -i -H "Accept: text/markdown" http://127.0.0.1:8787/

# Inspect MCP discovery metadata
curl -s http://127.0.0.1:8787/mcp | jq

# Call an MCP tool over Streamable HTTP
curl -s -X POST http://127.0.0.1:8787/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_publications","arguments":{"venue":"CIKM"}}}' | jq
```

---

## Deployment (Auto-Deploy Active)

**Production auto-deploy to `https://luisperez.me` is already configured and active.**

### Shipping Changes (For Humans & AI Agents)

You do **not** need to run manual Cloudflare deployments for normal updates:

1. Make your edits and run `npm run verify` locally.
2. `git commit` and `git push origin master`.
3. GitHub Actions ([`.github/workflows/ci-deploy.yml`](./.github/workflows/ci-deploy.yml)) automatically runs `npm run verify` and deploys live to Cloudflare Workers (`luisperez-me`, custom domains `luisperez.me` and `www.luisperez.me`) in ~45 seconds (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, and `ENABLE_CLOUDFLARE_DEPLOY=true` are already configured in repository settings).

> **Note for agents:** Do not touch unrelated DNS records on `luisperez.me` (`algorithms.luisperez.me`, `homegic.luisperez.me`, `ra.luisperez.me`, `taxvault.luisperez.me`, or MX/SPF/DKIM/DMARC records).

### Manual / Local CLI Deploy (Optional)

You can also trigger a redeploy from the GitHub Actions UI (`workflow_dispatch`) or deploy directly from your terminal:

```bash
cf auth login
npm run deploy
```

---

## Updating Content

- **Bio, career, skills, education, highlights, press:** Edit [`src/data/profile.ts`](./src/data/profile.ts).
- **Research publications:** Add or edit Markdown files in [`src/content/publications/`](./src/content/publications/) (schema defined in [`src/content.config.ts`](./src/content.config.ts)).
- **Teaching:** Edit [`src/content/teaching/`](./src/content/teaching/).
- **Static PDFs & images:** Place in `public/files/` and `public/images/`.

Run `npm run verify` after edits to ensure all HTML pages, Markdown mirrors, JSON/BibTeX exports, links, and MCP responses stay in sync.
