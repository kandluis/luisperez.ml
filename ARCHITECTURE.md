# Architecture — `luisperez.me`

`luisperez.me` is a dual-audience personal website, CV, and research archive engineered for both **human comprehension in under 10 seconds** and **complete, lossless extraction by search crawlers and AI agents**.

It compiles a single typed data layer into zero-JavaScript static HTML, rich academic & entity structured data, clean Markdown mirrors, JSON Resume / BibTeX exports, and an edge Cloudflare Worker supporting `Accept: text/markdown` content negotiation and a read-only Model Context Protocol (MCP) server.

---

## 1. System Architecture

```mermaid
flowchart TD
    subgraph Source["1. Single Source of Truth (Typed & Validated)"]
        P["src/data/profile.ts\n(Bio, Career, Education, Skills, Press, Principles)"]
        PUB["src/content/publications/*.md\n(10 Papers · Zod-validated frontmatter + BibTeX)"]
        TCH["src/content/teaching/*.md\n(NC A&T COMP285 Course)"]
        AST["public/files/*.pdf & public/images/*\n(Preserved PDFs, Avatar, Icons, CNAME)"]
    end

    subgraph Build["2. Astro Static Build (src/lib/generators.ts + structured-data.ts)"]
        HTML["Static Semantic HTML\n+ Schema.org JSON-LD\n+ Google Scholar citation_* tags"]
        MD["Markdown Mirrors\n/index.md, /experience.md,\n/publication/*.md, /llms.txt, /llms-full.txt"]
        DATA["Structured Exports\n/resume.json, /publications.json,\n/publications.bib, /data/site-snapshot.json"]
        DISC["Discovery & Feeds\n/.well-known/agent-card.json,\n/.well-known/mcp/server-card.json,\n/robots.txt, /sitemap-index.xml, /feed.xml"]
    end

    subgraph Edge["3. Cloudflare Workers + Static Assets (cloudflare.config.ts)"]
        CDN["Workers Static Assets CDN\n(PDFs, Images, CSS, JSON, .md — 0 Worker calls)"]
        W["worker/index.ts\n(Accept: text/markdown, 301 Legacy Redirects,\nDiscovery Link & Content-Signal Headers)"]
        MCP["worker/mcp.ts\n(Read-Only Streamable HTTP MCP Server /mcp)"]
    end

    subgraph Consumers["4. Consumers"]
        HUM["Human Visitors\n(Single-Column Editorial UI, Dark Mode, Markdown Toggle)"]
        BOT["Search & Academic Crawlers\n(Google, Google Scholar, Perplexity, OpenAI/Anthropic Bots)"]
        AGT["AI Agents & Coding Assistants\n(Claude, Cursor, A2A & WebMCP Browsers)"]
    end

    P --> HTML & MD & DATA & DISC
    PUB --> HTML & MD & DATA & DISC
    TCH --> HTML & MD & DATA & DISC
    AST --> CDN

    HTML & MD & DATA & DISC --> CDN
    CDN <--> W
    CDN <--> MCP

    HUM --> W
    BOT --> W & CDN
    AGT --> W & MCP & CDN
```

---

## 2. Edge Request Flow

Cloudflare Workers Static Assets uses a scoped `runWorkerFirst` list in `cloudflare.config.ts`:

- **Static binaries & direct data files** (`/files/*`, `/images/*`, `/_astro/*`, `/llms.txt`, `/resume.json`, `/publications.bib`, `/*.md`, `/.well-known/*`) bypass the Worker entirely and serve straight from Cloudflare's edge cache with headers from `public/_headers`.
- **HTML routes & `/mcp`** invoke `worker/index.ts` first to handle permanent 301 redirects, `Accept: text/markdown` content negotiation, extensionless legacy `/publication/<slug>` routes, discovery headers, and MCP JSON-RPC 2.0 requests.

```mermaid
sequenceDiagram
    participant Client
    participant Edge as Cloudflare Edge (worker/index.ts)
    participant Assets as Workers Static Assets (dist/)

    alt POST/GET /mcp
        Client->>Edge: POST /mcp (JSON-RPC 2.0: initialize / tools/call / resources/read)
        Edge->>Assets: env.ASSETS.fetch(/data/site-snapshot.json or /publications.json)
        Assets-->>Edge: Pre-built canonical JSON/Markdown
        Edge-->>Client: 200 OK JSON-RPC Response + CORS + Content-Signal
    else Legacy Jekyll URL (e.g. /bio/, /publication/2014-spring-teaching-1)
        Client->>Edge: GET /bio/
        Edge-->>Client: 301 Moved Permanently -> /
    else Agent Request (Accept: text/markdown or ?format=md)
        Client->>Edge: GET /publication/2021-10-26-eta-prediction (Accept: text/markdown)
        Edge->>Assets: env.ASSETS.fetch(/publication/2021-10-26-eta-prediction.md)
        Assets-->>Edge: Pristine Markdown
        Edge-->>Client: 200 OK (text/markdown, Vary: Accept, x-markdown-tokens, Content-Signal)
    else Human Browser (Accept: text/html)
        Client->>Edge: GET /
        Edge->>Assets: env.ASSETS.fetch(/index.html)
        Assets-->>Edge: Static HTML + JSON-LD
        Edge-->>Client: 200 OK (text/html, Vary: Accept, Link: </llms.txt>, Content-Signal)
    end
```

---

## 3. Dual-Audience Design Decisions

### Human UX/UI
- **Warm Single-Column Editorial Landing Page (`/`):** A focused 740px single-column layout organized into four beats:
  1. Portrait, greeting, current role (Senior Staff / Principal Engineer & formal Tech Lead at Waymo directing a ~50-person org within an immediate broader org of over ~200), direct contact/social links, and a 3-paragraph bio letter covering Waymo, Meta AI, DeepMind, Google, NC A&T, Stanford, Harvard, ~6,000 Google Scholar citations (h-index 6), and a pending 2025 US patent application.
  2. Selected work (6 curated items linking to Waymo, COMP285, Google Maps GNNs, Meta AI, Procella, and Data Augmentation).
  3. Career timeline snapshot (7 roles linking to `/experience/#<id>`).
  4. Mission & operating principles.
  *(Structured `proofMetrics` — `Waymo`, `38% Lower Simulation Cost`, `6.0k+ Citations`, `Tens of billions/mo Prior Systems & ML Scale` — along with `focusThemes`, `detailedBioParagraphs`, and `highlights` are emitted into `/index.md`, `/llms-full.txt`, and MCP `get_profile` rather than duplicating cards on `/` HTML.)*
- **Progressive Disclosure:** Compact homepage sections lead cleanly into full views:
  - `/experience/` — Complete work history with quantified bullets, supporting external references, education (with notes & honors references), patents, technical skills, publications/teaching/open-source summaries, and print-ready `@media print` styling.
  - `/publications/` — Instant client-side progressive-enhancement search, venue/topic filter chips, and 1-click BibTeX copy (with all 10 papers fully rendered in static HTML for zero-JS visitors).
  - `/publication/<slug>` — Dedicated monograph layout per paper with full abstract, author highlights, impact summary, PDF/publisher/code actions, and copyable citation + BibTeX.
  - `/teaching/` & `/teaching/comp285-algorithms/` — NC A&T course impact metrics, syllabus, YouTube lectures, and open course links.
- **In-Page Markdown Toggle (`md`):** Every content page includes a compact header `md` toggle (`Header.astro` + `AgentViewPanel.astro`) that switches in-place to the exact clean Markdown served to AI agents, displaying an estimated token count, 1-click Copy Markdown, and quick links to machine endpoints. Without JavaScript, the `md` link navigates directly to the `.md` mirror.
- **Zero-JS Core & Accessibility:** Tailwind CSS v4 compiles minimal static CSS; dark mode respects `prefers-color-scheme` with flash-free hydration; semantic landmarks (`<header>`, `<main>`, `<article>`, `<nav>`, `<footer>`) and skip links are built into `src/layouts/BaseLayout.astro`.

### Bot & AI-Agent Layer
All machine formats are generated automatically during `astro build` from `src/data/profile.ts` and Astro Content Collections (`src/content/*`), guaranteeing **zero drift** between what humans read and what bots ingest.

| Endpoint / Mechanism | Format | Purpose |
| :--- | :--- | :--- |
| `/llms.txt` | Markdown | Curated AI-agent discovery map following the `llms.txt` specification |
| `/llms-full.txt` | Markdown | Complete single-request dossier (bio, CV, all 10 abstracts & BibTeX, teaching) |
| `/index.md`, `/experience.md`, `/publications.md`, `/publication/<slug>.md`, `/teaching.md`, `/teaching/<slug>.md`, `/terms.md` | `text/markdown` | Direct per-page Markdown mirrors |
| `Accept: text/markdown` (or `?format=md`) | `text/markdown` | RFC 9110 HTTP content negotiation via `worker/index.ts` returning `Vary: Accept`, `Content-Signal`, and `x-markdown-tokens` |
| `/resume.json` | JSON Resume v1 | Standard structured career, education, awards, publications, and skills |
| `/publications.json` | JSON | Typed publication catalog with DOI, arXiv ID, tags, abstracts, PDF URLs, and BibTeX |
| `/publications.bib` | BibTeX | Complete BibTeX bibliography for all 10 papers |
| `/mcp` | JSON-RPC 2.0 (Streamable HTTP) | Public read-only MCP server exposing 6 tools and 5 resources (`worker/mcp.ts`) |
| `/.well-known/agent-card.json` & `/.well-known/agent.json` | JSON (A2A) | Agent2Agent capability discovery card |
| `/.well-known/mcp/server-card.json` | JSON | MCP Server Card metadata for automated agent registries |
| `navigator.modelContext` (WebMCP) | Client JS (Progressive) | Registers read-only tools (`get_profile`, `search_publications`, `get_page_markdown`) in WebMCP-capable browsers |
| Embedded `<script type="application/ld+json">` | Schema.org JSON-LD | `ProfilePage` + `Person` + `WebSite` (`/`), `ScholarlyArticle` + `BreadcrumbList` (`/publication/*`), `Course` (`/teaching/*`) |
| `<meta name="citation_*">` | Highwire Press | Google Scholar & academic harvester tags (`citation_title`, `citation_author`, `citation_publication_date`, `citation_pdf_url`, `citation_doi`, `citation_arxiv_id`) |
| `/robots.txt`, `/sitemap-index.xml`, `/sitemap.xml`, `/feed.xml` | Text / XML / Atom | Explicit permissions for search & AI crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, etc.) plus legacy Atom feed |

---

## 4. MCP Server Contract (`/mcp`)

`worker/mcp.ts` implements a stateless, read-only **Model Context Protocol** endpoint over Streamable HTTP (protocol versions `2025-03-26` and `2024-11-05`):

- **Methods supported:** `initialize`, `notifications/initialized`, `ping`, `tools/list`, `tools/call`, `resources/list`, `resources/read` (single and batch JSON-RPC 2.0 payloads; 64KB body cap; CORS enabled).
- **Tools (`readOnlyHint: true`, `idempotentHint: true`):**
  1. `get_profile` — Bio, current role, metrics, principles, education, skills, social links.
  2. `get_experience` — Career history with optional `company` and `keyword` filters.
  3. `search_publications` — Search papers by `query`, `venue`, `tag`, `year`, or `featuredOnly`.
  4. `get_publication` — Complete record, abstract, links, and BibTeX for a `slug`.
  5. `get_teaching` — NC A&T COMP285 course details, metrics, and resources.
  6. `get_full_dossier` — Full Markdown dossier (`/llms-full.txt`).
- **Resources:** `luisperez://llms.txt`, `luisperez://llms-full.txt`, `luisperez://resume.json`, `luisperez://publications.json`, `luisperez://publications.bib`.
- **Browser / Discovery (`GET /mcp`):** Returns a human- and machine-readable JSON manifest of supported tools, resources, and an example `POST` request.

---

## 5. Legacy Link & Asset Preservation

Migrating off Jekyll/academicpages preserves all inbound links, academic citations, and PDF paths using **both** Worker HTTP `301` redirects and static HTML `<meta http-equiv="refresh">` fallbacks (so the static `dist/` bundle also works standalone on GitHub Pages):

| Legacy URL | Behavior | Target |
| :--- | :--- | :--- |
| `/` | Canonical 200 OK | `/` |
| `/bio`, `/bio/`, `/bio.html` | 301 Redirect (+ HTML fallback) | `/` |
| `/experience`, `/experience/` | Canonical 200 OK | `/experience/` |
| `/portfolio`, `/portfolio/` | 301 Redirect (+ HTML fallback) | `/experience/` |
| `/publications`, `/publications/` | Canonical 200 OK | `/publications/` |
| `/publication/<9 legacy slugs + 2022 R Journal>` | Canonical 200 OK (no redirect hop via Worker) | Exact legacy slugs preserved alongside 10th paper |
| `/publication/2014-spring-teaching-1` | 301 Redirect (+ HTML fallback) | `/teaching/comp285-algorithms/` |
| `/teaching`, `/teaching/` | Canonical 200 OK | `/teaching/` |
| `/terms/`, `/sitemap/`, `/404.html`, `/feed.xml`, `/sitemap.xml` | Canonical 200 OK | Preserved |
| `/year-archive/`, `/wordpress/blog-posts/`, `/categories/`, `/tags/` | 301 Redirect (+ HTML fallback) | `/publications/` |
| `/page-archive/`, `/collection-archive/` | 301 Redirect (+ HTML fallback) | `/sitemap/` |
| `/files/*.pdf` (7 PDFs) & `/images/*` | Static CDN 200 OK | Exact legacy paths in `public/` |

### Bugs Fixed During Migration
- Fixed copy-pasted image-augmentation excerpt on `2021-10-26-eta-prediction` (now accurately summarizes Google Maps GNN ETA prediction).
- Populated `sameAs` links in `Person` JSON-LD (previously emitted `null`), added `og:image` and real `og:description`.
- Fixed broken Google Scholar conditional (`author.googlescholar` → `profile.socials`).
- Fixed missing local PDF link for `2017-12-11-yelp-reviews` by pointing directly to `https://arxiv.org/pdf/1712.04350`.
- Cleaned typos in experience descriptions and removed deprecated Universal Analytics / `linkhelp.clients.google.com` scripts.

---

## 6. Repository Structure

```text
.
├── ARCHITECTURE.md               # System design, protocols, and maintenance guide
├── README.md                     # Developer quickstart and deployment guide
├── astro.config.mjs              # Astro 7 static config + Tailwind v4 + Sitemap
├── cloudflare.config.ts          # Typed Cloudflare Workers, Domains, Static Assets & Observability config
├── wrangler.config.ts            # Build tooling config (dist/ assetsDirectory, source maps, generated types)
├── public/
│   ├── CNAME                     # Custom domain (luisperez.me) for static fallback
│   ├── _headers                  # Edge Content-Type, Content-Signal, CORS & Cache headers
│   ├── favicon.ico
│   ├── files/                    # Hosted research paper PDFs (7 files)
│   └── images/                   # Portrait and webmanifest icons
├── src/
│   ├── content.config.ts         # Zod schemas for publications & teaching collections
│   ├── content/
│   │   ├── publications/*.md     # Canonical source for all 10 papers
│   │   └── teaching/*.md         # Canonical source for COMP285 course
│   ├── data/profile.ts           # Canonical bio, career, skills, education, press, principles
│   ├── lib/
│   │   ├── content.ts            # Collection sorting, URL helpers, token estimator
│   │   ├── generators.ts         # Single-source generators for .md, llms.txt, JSON, BibTeX, Atom
│   │   └── structured-data.ts    # Schema.org JSON-LD & Google Scholar citation_* builders
│   ├── layouts/BaseLayout.astro  # Semantic shell, metadata, theme, Agent View & WebMCP hooks
│   ├── components/               # Header, Footer, AgentViewPanel, PublicationCard, RedirectPage
│   ├── styles/global.css         # Tailwind v4 entry, editorial prose, print CV rules
│   └── pages/                    # HTML pages, static redirects, .md/.json/.bib/.xml endpoints
├── worker/
│   ├── index.ts                  # Edge router: Markdown negotiation, 301s, discovery headers
│   └── mcp.ts                    # Stateless read-only Streamable HTTP MCP server
├── scripts/verify-build.mjs      # 1,000+ post-build link, schema, and artifact assertions
├── tests/worker.test.ts          # Vitest integration suite against built dist/ assets
└── .github/workflows/ci-deploy.yml # Active CI verification + automatic Cloudflare Workers deploy on push to master
```

---

## 7. How to Update Content

Because all human pages and machine endpoints derive from one canonical source:

- **Update bio, role, career, skills, press, or principles:** Edit `src/data/profile.ts` and run `npm run verify`.
- **Add a new publication:**
  1. Add a new Markdown file under `src/content/publications/<slug>.md` matching the Zod schema in `src/content.config.ts`.
  2. Drop any hosted PDF into `public/files/`.
  3. Run `npm run verify` — the build automatically updates `/`, `/publications/`, `/publication/<slug>`, `/publication/<slug>.md`, `/llms.txt`, `/llms-full.txt`, `/resume.json`, `/publications.json`, `/publications.bib`, `/feed.xml`, `/sitemap-index.xml`, and `/mcp`.
- **Update Worker bindings or routes:** Edit `cloudflare.config.ts`, then run `npm run verify` (which regenerates `.cloudflare/types/index.d.ts` automatically).

---

## 8. Observability, Security & Deployment

- **Observability:** `cloudflare.config.ts` enables both Workers Logs (`observability.logs.enabled: true`) and Workers Traces (`observability.traces.enabled: true`, 10% sampling), emitting structured JSON logs for Markdown negotiations and MCP calls.
- **Security:** Strictly read-only public data with no secrets in source control, 64KB body limit on `POST /mcp`, zero mutable module-level request state, and `X-Content-Type-Options: nosniff` + `Referrer-Policy` headers.
- **Automated Deployment (Active — Default Workflow for Humans & AI Agents):**
  - GitHub Actions (`.github/workflows/ci-deploy.yml`) is **already configured and active** on `kandluis/luisperez.ml` (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, and `ENABLE_CLOUDFLARE_DEPLOY=true` are set).
  - **To deploy changes:** run `npm run verify`, then `git commit` and `git push origin master`. GitHub Actions automatically runs `verify` and deploys via `npm run deploy` (`cf deploy --prebuilt`) to **`https://luisperez.me`** and **`https://www.luisperez.me`** in ~45 seconds.
  - Manual re-runs are supported via GitHub Actions `workflow_dispatch` or locally via `npm run deploy` (using `cf auth login`).
  - **DNS / Custom Domains Safety:** `cloudflare.config.ts` binds Custom Domains `luisperez.me` and `www.luisperez.me` (`www` 301-redirects to `https://luisperez.me`). Never alter unrelated zone DNS records (`algorithms.luisperez.me`, `homegic.luisperez.me`, `ra.luisperez.me`, `taxvault.luisperez.me`, or MX/SPF/DKIM/DMARC email records).
- **Static Hosting Fallback:** `dist/` is self-contained and includes static HTML redirects, `CNAME`, `.md` files, `/llms.txt`, `/resume.json`, and `/.well-known/*`.
