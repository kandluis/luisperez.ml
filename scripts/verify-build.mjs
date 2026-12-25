import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const errors = [];
let checksPassed = 0;

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
  } else {
    checksPassed++;
  }
}

function fileExists(relPath) {
  return fs.existsSync(path.join(DIST, relPath));
}

function readText(relPath) {
  return fs.readFileSync(path.join(DIST, relPath), 'utf8');
}

function walkFiles(dir, extFilter) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extFilter));
    } else if (!extFilter || extFilter(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

assert(fs.existsSync(DIST), 'dist/ directory must exist (run npm run build first)');

// 1. Required canonical HTML pages & legacy redirects
const requiredFiles = [
  'index.html',
  'experience/index.html',
  'publications/index.html',
  'teaching/index.html',
  'teaching/comp285-algorithms/index.html',
  'terms/index.html',
  'sitemap/index.html',
  '404.html',
  // Legacy redirects (static fallback)
  'bio/index.html',
  'bio.html',
  'portfolio/index.html',
  'publication/2014-spring-teaching-1/index.html',
  'year-archive/index.html',
  'page-archive/index.html',
  'collection-archive/index.html',
  'categories/index.html',
  'tags/index.html',
  'wordpress/blog-posts/index.html',
  // Machine & AI-agent endpoints
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'resume.json',
  'publications.json',
  'publications.bib',
  'feed.xml',
  'sitemap.xml',
  'sitemap-index.xml',
  'index.md',
  'experience.md',
  'publications.md',
  'teaching.md',
  'teaching/comp285-algorithms.md',
  'terms.md',
  '.well-known/agent-card.json',
  '.well-known/agent.json',
  '.well-known/mcp/server-card.json',
  'data/site-snapshot.json',
  '_headers',
  'CNAME',
  'favicon.ico',
  // Legacy static assets & PDFs
  'images/profile.jpeg',
  'files/1712.04621.pdf',
  'files/2102.10535.pdf',
  'files/2102.10540.pdf',
  'files/eta-prediction.pdf',
  'files/procella.pdf',
  'files/provenance-in-r.pdf',
  'files/squad-v2.0.pdf',
];

const publicationSlugs = [
  '2014-08-29-using-rdatatracker',
  '2017-12-11-yelp-reviews',
  '2017-12-13-effectiveness-of-data-augmentation',
  '2018-03-01-provenance-in-r',
  '2018-12-14-squad-v2.0',
  '2019-09-09-procella',
  '2021-02-21-code-generation',
  '2021-02-21-self-play',
  '2021-10-26-eta-prediction',
];

for (const slug of publicationSlugs) {
  requiredFiles.push(`publication/${slug}/index.html`);
  requiredFiles.push(`publication/${slug}.md`);
}

for (const rel of requiredFiles) {
  assert(fileExists(rel), `Missing required output file: dist/${rel}`);
}

// 2. Validate JSON artifacts
const jsonFiles = [
  'resume.json',
  'publications.json',
  '.well-known/agent-card.json',
  '.well-known/agent.json',
  '.well-known/mcp/server-card.json',
  'data/site-snapshot.json',
];

for (const jf of jsonFiles) {
  if (!fileExists(jf)) continue;
  try {
    const parsed = JSON.parse(readText(jf));
    assert(typeof parsed === 'object' && parsed !== null, `Invalid JSON object in ${jf}`);
  } catch (err) {
    errors.push(`Failed parsing JSON ${jf}: ${err.message}`);
  }
}

const resume = JSON.parse(readText('resume.json'));
assert(resume.basics?.name === 'Luis Perez', 'resume.json basics.name must be Luis Perez');
assert(resume.basics?.email === 'contact@luisperez.me', 'resume.json email mismatch');
assert(Array.isArray(resume.work) && resume.work.length === 7, `Expected 7 work entries, got ${resume.work?.length}`);
assert(Array.isArray(resume.publications) && resume.publications.length === 9, `Expected 9 publications in resume.json`);

const pubsJson = JSON.parse(readText('publications.json'));
assert(pubsJson.count === 9 && pubsJson.publications.length === 9, 'publications.json must contain all 9 papers');
const etaPaper = pubsJson.publications.find((p) => p.slug === '2021-10-26-eta-prediction');
assert(
  etaPaper && !etaPaper.excerpt.toLowerCase().includes('data augmentation'),
  'ETA paper excerpt must not contain the legacy copy-pasted data augmentation excerpt',
);

// 3. Validate BibTeX, llms.txt, llms-full.txt, robots.txt, feed.xml
const bib = readText('publications.bib');
const bibEntries = bib.match(/@(inproceedings|article|techreport)\{/g) || [];
assert(bibEntries.length === 9, `Expected 9 BibTeX entries in publications.bib, got ${bibEntries.length}`);

const llmsTxt = readText('llms.txt');
assert(llmsTxt.includes('# Luis Perez') && llmsTxt.includes('/llms-full.txt') && llmsTxt.includes('/mcp'), 'llms.txt missing required links');

const llmsFull = readText('llms-full.txt');
assert(llmsFull.length > 10_000, 'llms-full.txt unexpectedly short');
for (const slug of publicationSlugs) {
  assert(llmsFull.includes(slug), `llms-full.txt missing publication ${slug}`);
}

const robots = readText('robots.txt');
assert(robots.includes('GPTBot') && robots.includes('ClaudeBot') && robots.includes('Sitemap: https://luisperez.me/sitemap-index.xml'), 'robots.txt incomplete');

const feed = readText('feed.xml');
assert(feed.includes('<feed xmlns="http://www.w3.org/2005/Atom">') && feed.includes('ETA Prediction'), 'feed.xml invalid');

// 4. Validate JSON-LD on HTML pages & Google Scholar citation_* tags on all 9 publication pages
const jsonLdRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
for (const rel of ['index.html', 'experience/index.html', 'publications/index.html', 'teaching/index.html']) {
  const html = readText(rel);
  const matches = [...html.matchAll(jsonLdRe)];
  assert(matches.length >= 1, `Missing JSON-LD script in ${rel}`);
  for (const m of matches) {
    try {
      const obj = JSON.parse(m[1]);
      assert(obj['@context'] === 'https://schema.org', `Invalid @context in ${rel}`);
      assert(!m[1].includes('"sameAs":null'), `Null sameAs detected in ${rel}`);
    } catch (err) {
      errors.push(`Malformed JSON-LD in ${rel}: ${err.message}`);
    }
  }
}

for (const slug of publicationSlugs) {
  const html = readText(`publication/${slug}/index.html`);
  assert(html.includes('name="citation_title"'), `Missing citation_title meta tag on ${slug}`);
  assert(html.includes('name="citation_author"'), `Missing citation_author meta tag on ${slug}`);
  assert(html.includes('name="citation_publication_date"'), `Missing citation_publication_date meta tag on ${slug}`);
  assert(html.includes('"@type":"ScholarlyArticle"'), `Missing ScholarlyArticle JSON-LD on ${slug}`);
}

// 5. Verify EVERY internal href/src across ALL generated HTML files resolves to a real dist file (or /mcp)
const htmlFiles = walkFiles(DIST, (name) => name.endsWith('.html'));
const attrRe = /(?:href|src)="(\/[^"#?]*)(?:[#?][^"]*)?"/g;

function internalPathResolves(urlPath) {
  if (urlPath === '/' || urlPath === '/mcp') return true;
  const clean = urlPath.replace(/^\/+/, '');
  if (fileExists(clean)) return true;
  if (fileExists(path.join(clean, 'index.html'))) return true;
  if (clean.endsWith('/') && fileExists(path.join(clean.slice(0, -1), 'index.html'))) return true;
  return false;
}

for (const fullFile of htmlFiles) {
  const relFile = path.relative(DIST, fullFile);
  const html = fs.readFileSync(fullFile, 'utf8');
  for (const match of html.matchAll(attrRe)) {
    const target = match[1];
    assert(internalPathResolves(target), `Broken internal link "${target}" found in ${relFile}`);
  }
}

// 6. Verify all critical legacy external URLs are preserved somewhere in the built site
const allHtmlConcat = htmlFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const preservedExternalUrls = [
  'https://waymo.com/',
  'https://ai.facebook.com/',
  'https://ai.facebook.com/blog/reengineering-facebook-ais-deep-learning-platforms-for-interoperability/',
  'https://www.deepmind.com',
  'https://www.deepmind.com/blog/traffic-prediction-with-advanced-graph-neural-networks',
  'https://blog.google/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/',
  'https://research.google/pubs/pub48388/',
  'https://www.vldb.org/pvldb/vol12/p2022-chattopadhyay.pdf',
  'https://dl.acm.org/doi/abs/10.1145/3459637.3481916',
  'https://arxiv.org/abs/1712.04621',
  'https://arxiv.org/abs/1712.04350',
  'https://arxiv.org/abs/2102.10535',
  'https://arxiv.org/abs/2102.10540',
  'https://www.mdpi.com/2227-9709/5/1/12',
  'https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1194/reports/default/15709657.pdf',
  'https://github.com/facebookresearch/recipes',
  'https://pytorch.org/tutorials/recipes/recipes_index.html',
  'https://github.com/kandluis/terrazero',
  'https://github.com/kandluis/sap2000',
  'https://github.com/End-to-end-provenance/RDataTracker',
  'https://algorithms.luisperez.me',
  'https://kandluis.github.io/algorithms-course/',
  'https://www.youtube.com/playlist?list=PL0KKKLEqGOyIgXP_kzDFcS9OB807s2Ar5',
  'https://scholar.google.com/citations?user=WdafpDsAAAAJ&hl=en',
  'https://github.com/kandluis',
  'https://www.linkedin.com/in/nautilik',
  'https://twitter.com/nautilik',
  'https://www.youtube.com/@nautilik',
  'https://www.facebook.com/kandluis',
  'https://graphics.stanford.edu/~djames/',
  'https://profiles.stanford.edu/jure-leskovec',
  'https://www.stanford.edu/',
  'https://www.harvard.edu/',
  'https://www.ncat.edu/',
  'https://wyss.harvard.edu/media-post/termes/',
  'https://projects.iq.harvard.edu/provenance-at-harvard/publications/using-introspection-collect-provenance-r',
  'https://www.oculus.com/horizon-worlds/',
  'https://www.cnbc.com/2020/09/03/covid-19-forced-google-maps-to-change-how-it-predicts-traffic.html',
  'https://www.theverge.com/2020/9/3/21419632/how-google-maps-predicts-traffic-eta-ai-machine-learning-deepmind',
  'https://venturebeat.com/2020/09/03/deepmind-claims-its-ai-improved-google-maps-travel-time-estimates-by-up-to-50/',
  'https://www.engadget.com/google-maps-deep-mind-ai-accuracy-140005698.html',
  'https://www.cnet.com/news/heres-how-google-maps-uses-ai-to-predict-traffic-and-calculate-routes/',
  'https://www.zdnet.com/article/google-maps-and-deepmind-enhance-ai-capabilities-to-improve-route-calculations/',
  'https://www.youtube.com/watch?v=9cxhvQK9ALQ',
];

for (const extUrl of preservedExternalUrls) {
  assert(allHtmlConcat.includes(extUrl), `Preserved external URL missing from built site: ${extUrl}`);
}

if (errors.length > 0) {
  console.error(`\n❌ Build verification FAILED with ${errors.length} error(s):\n`);
  for (const e of errors) {
    console.error(`  - ${e}`);
  }
  process.exit(1);
}

console.log(`✅ Build verification PASSED (${checksPassed} checks across ${htmlFiles.length} HTML files and all agent endpoints).`);
