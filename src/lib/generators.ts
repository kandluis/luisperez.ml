import { profile, siteConfig } from '../data/profile';
import {
  absoluteUrl,
  escapeXml,
  formatAuthors,
  formatIsoDate,
  publicationMarkdownUrl,
  publicationUrl,
  teachingMarkdownUrl,
  teachingUrl,
  type PublicationEntry,
  type TeachingEntry,
} from './content';

export function generateHomeMarkdown(
  publications: PublicationEntry[],
  teaching: TeachingEntry[],
): string {
  const featured = publications.filter((p) => p.data.featured);
  const lines: string[] = [
    `# ${profile.name} — ${profile.role}`,
    '',
    `> ${profile.shortBio}`,
    '',
    `- **Canonical URL:** ${siteConfig.url}`,
    `- **Current Role:** ${profile.currentEmployer.role} at [${profile.currentEmployer.name}](${profile.currentEmployer.url}) (${profile.currentEmployer.since}–Present)`,
    `- **Location:** ${profile.location.display}`,
    `- **Email:** ${profile.email}`,
    ...profile.socials.map((s) => `- **${s.label}:** ${s.url}`),
    '',
    '## Key Highlights',
    ...profile.proofMetrics.map((m) => `- **${m.value} (${m.label}):** ${m.detail}`),
    '',
    '## Recent Work at Waymo (Aug 2022–Present)',
    ...profile.focusThemes.flatMap((t) => [
      `### ${t.title} (${t.tag})`,
      ...t.bullets.map((b) => `- ${b}`),
      '',
    ]),
    '## Bio',
    ...profile.detailedBioParagraphs.flatMap((p) => [p, '']),
    '## Featured Research',
    ...featured.map((pub) => {
      const url = absoluteUrl(publicationUrl(pub.data.slug));
      const mdUrl = absoluteUrl(publicationMarkdownUrl(pub.data.slug));
      return `- **[${pub.data.title}](${url})** (${pub.data.venue}, ${pub.data.date.getUTCFullYear()}) — ${pub.data.impactNote || pub.data.excerpt} ([Markdown](${mdUrl})${pub.data.paperUrl ? ` | [Paper](${pub.data.paperUrl})` : ''}${pub.data.pdfUrl ? ` | [PDF](${absoluteUrl(pub.data.pdfUrl)})` : ''})`;
    }),
    '',
    '## Patents',
    ...profile.patents.map(
      (p) => `- **${p.title}** — ${p.jurisdiction} (${p.status.toLowerCase()}, filed ${p.filedYear}), ${p.role.toLowerCase()}.`,
    ),
    '',
    '## Career Snapshot',
    ...profile.experience.map(
      (exp) => `- **${exp.periodLabel} — ${exp.company} (${exp.role}):** ${exp.summary}`,
    ),
    '',
    '## Teaching',
    ...teaching.map(
      (c) =>
        `- **[${c.data.title}](${absoluteUrl(teachingUrl(c.data.slug))})** (${c.data.institution}, ${c.data.term}) — ${c.data.excerpt} ([Course Site](${c.data.courseUrl}))`,
    ),
    '',
    '## Selected Highlights & Press',
    ...profile.highlights.map(
      (h) => `- **[${h.category}] [${h.title}](${h.url})** (${h.year || ''}): ${h.summary}`,
    ),
    '',
    '### Google Maps GNN Press Coverage',
    ...profile.pressCoverage.map((item) => `- [${item.outlet}: ${item.title}](${item.url})`),
    '',
    '## Mission & Principles',
    profile.mission,
    '',
    ...profile.principles.map((p) => `- **${p.title}:** ${p.description}`),
    '',
    '## Machine & Agent Endpoints',
    `- [llms.txt](${siteConfig.url}/llms.txt): Curated AI index`,
    `- [llms-full.txt](${siteConfig.url}/llms-full.txt): Complete single-file site dossier`,
    `- [resume.json](${siteConfig.url}/resume.json): Structured JSON Resume v1`,
    `- [publications.json](${siteConfig.url}/publications.json): Structured publication metadata`,
    `- [publications.bib](${siteConfig.url}/publications.bib): Complete BibTeX bibliography`,
    `- [Agent Card](${siteConfig.url}/.well-known/agent-card.json): A2A discovery card`,
    `- [MCP Endpoint](${siteConfig.url}/mcp): Read-only Streamable HTTP MCP server`,
  ];
  return `${lines.join('\n')}\n`;
}

export function generateExperienceMarkdown(
  publications: PublicationEntry[],
  teaching: TeachingEntry[],
): string {
  const lines: string[] = [
    `# Experience & CV — ${profile.name}`,
    '',
    `> ${profile.role} at ${profile.currentEmployer.name}. ${profile.headline}`,
    '',
    `- **Email:** ${profile.email}`,
    `- **Location:** ${profile.location.display}`,
    `- **JSON Resume:** ${siteConfig.url}/resume.json`,
    '',
    '## Work Experience',
  ];

  for (const exp of profile.experience) {
    lines.push('');
    lines.push(`### ${exp.company} — ${exp.role} (${exp.periodLabel})`);
    if (exp.parentOrg || exp.location) {
      lines.push(`*${[exp.parentOrg, exp.location].filter(Boolean).join(' · ')}*`);
    }
    lines.push('');
    lines.push(exp.summary);
    lines.push('');
    for (const h of exp.highlights) {
      lines.push(`- ${h}`);
    }
    if (exp.links && exp.links.length > 0) {
      lines.push(`- **References:** ${exp.links.map((l) => `[${l.label}](${l.url})`).join(' · ')}`);
    }
  }

  lines.push('', '## Technical Skills');
  for (const group of profile.skills) {
    lines.push('', `### ${group.category}`);
    for (const sub of group.subgroups) {
      lines.push(`- **${sub.label}:** ${sub.items.join(', ')}`);
    }
  }

  lines.push('', '## Education');
  for (const edu of profile.education) {
    lines.push('', `### ${edu.institution} — ${edu.degree} (${edu.graduationYear})`);
    lines.push(`- **Field:** ${edu.field}`);
    if (edu.gpa) lines.push(`- **GPA:** ${edu.gpa}`);
    if (edu.honors?.length) lines.push(`- **Honors & Scores:** ${edu.honors.join(' · ')}`);
    if (edu.advisors?.length) {
      lines.push(`- **Advisors & Collaborators:** ${edu.advisors.map((a) => `[${a.label}](${a.url})`).join(', ')}`);
    }
    if (edu.notes?.length) {
      for (const n of edu.notes) lines.push(`- ${n}`);
    }
    if (edu.links?.length) {
      lines.push(`- **References:** ${edu.links.map((l) => `[${l.label}](${l.url})`).join(' · ')}`);
    }
  }

  lines.push('', '## Selected Publications');
  for (const pub of publications) {
    lines.push(
      `- **[${pub.data.title}](${absoluteUrl(publicationUrl(pub.data.slug))})** (${pub.data.venue}, ${pub.data.date.getUTCFullYear()}) — ${formatAuthors(pub.data.authors, pub.data.etAl)}`,
    );
  }

  lines.push('', '## Patents');
  for (const patent of profile.patents) {
    lines.push(
      `- **${patent.title}** — ${patent.jurisdiction} (${patent.status.toLowerCase()}, filed ${patent.filedYear}), ${patent.role.toLowerCase()}.`,
    );
  }

  lines.push('', '## Teaching');
  for (const course of teaching) {
    lines.push(
      `- **[${course.data.title}](${absoluteUrl(teachingUrl(course.data.slug))})** — ${course.data.institution} (${course.data.term})`,
    );
  }

  if (profile.openSourceProjects.length > 0) {
    lines.push('', '## Selected Open Source');
    for (const repo of profile.openSourceProjects) {
      lines.push(`- **[${repo.name}](${repo.url})** (${repo.stars}★) — ${repo.summary}`);
    }
  }

  return `${lines.join('\n')}\n`;
}

export function generatePublicationMarkdown(pub: PublicationEntry): string {
  const canonical = absoluteUrl(publicationUrl(pub.data.slug));
  const lines: string[] = [
    `# ${pub.data.title}`,
    '',
    `> ${pub.data.excerpt}`,
    '',
    `- **Authors:** ${formatAuthors(pub.data.authors, pub.data.etAl)}`,
    `- **Published:** ${formatIsoDate(pub.data.date)}`,
    `- **Venue:** ${pub.data.venueFull || pub.data.venue}`,
    `- **Tags:** ${pub.data.tags.join(', ')}`,
    `- **Canonical Page:** ${canonical}`,
    ...(pub.data.paperUrl ? [`- **Publisher / Paper Link:** ${pub.data.paperUrl}`] : []),
    ...(pub.data.pdfUrl ? [`- **PDF Download:** ${absoluteUrl(pub.data.pdfUrl)}`] : []),
    ...(pub.data.codeUrl ? [`- **Code Repository:** ${pub.data.codeUrl}`] : []),
    ...(pub.data.doi ? [`- **DOI:** https://doi.org/${pub.data.doi}`] : []),
    ...(pub.data.arxivId ? [`- **arXiv:** https://arxiv.org/abs/${pub.data.arxivId}`] : []),
    ...(pub.data.dblpUrl ? [`- **DBLP:** ${pub.data.dblpUrl}`] : []),
    '',
    '## Abstract',
    '',
    (pub.body || pub.data.excerpt).trim(),
    '',
    '## Recommended Citation',
    '',
    pub.data.citation,
    '',
    '## BibTeX',
    '',
    '```bibtex',
    pub.data.bibtex.trim(),
    '```',
  ];
  return `${lines.join('\n')}\n`;
}

export function generatePublicationsMarkdown(publications: PublicationEntry[]): string {
  const lines: string[] = [
    `# Publications — ${profile.name}`,
    '',
    `> Complete archive of ${publications.length} research papers, systems publications, and preprints by ${profile.name}.`,
    '',
    `- **Google Scholar:** ${profile.socials.find((s) => s.id === 'scholar')?.url}`,
    `- **Structured JSON:** ${siteConfig.url}/publications.json`,
    `- **Complete BibTeX:** ${siteConfig.url}/publications.bib`,
    '',
  ];

  for (const pub of publications) {
    const canonical = absoluteUrl(publicationUrl(pub.data.slug));
    const mdUrl = absoluteUrl(publicationMarkdownUrl(pub.data.slug));
    lines.push(`## ${pub.data.title}`);
    lines.push('');
    lines.push(
      `**${pub.data.venue}** · ${formatIsoDate(pub.data.date)} · ${formatAuthors(pub.data.authors, pub.data.etAl)}`,
    );
    lines.push('');
    lines.push(pub.data.excerpt);
    lines.push('');
    const linkParts = [
      `[Details](${canonical})`,
      `[Markdown](${mdUrl})`,
      ...(pub.data.paperUrl ? [`[Paper](${pub.data.paperUrl})`] : []),
      ...(pub.data.pdfUrl ? [`[PDF](${absoluteUrl(pub.data.pdfUrl)})`] : []),
      ...(pub.data.codeUrl ? [`[Code](${pub.data.codeUrl})`] : []),
      ...(pub.data.dblpUrl ? [`[DBLP](${pub.data.dblpUrl})`] : []),
    ];
    lines.push(`- **Links:** ${linkParts.join(' · ')}`);
    lines.push(`- **Tags:** ${pub.data.tags.join(', ')}`);
    lines.push(`- **Citation:** ${pub.data.citation}`);
    lines.push('');
  }

  if (profile.patents.length > 0) {
    lines.push('## Patents', '');
    for (const patent of profile.patents) {
      lines.push(
        `- **${patent.title}** — ${patent.jurisdiction} (${patent.status.toLowerCase()}, filed ${patent.filedYear}), ${patent.role.toLowerCase()}.`,
      );
    }
    lines.push('');
  }

  return `${lines.join('\n')}\n`;
}

export function generateCourseMarkdown(course: TeachingEntry): string {
  const lines: string[] = [
    `# ${course.data.title}`,
    '',
    `> ${course.data.excerpt}`,
    '',
    `- **Institution:** ${course.data.institution} (${course.data.department})`,
    `- **Term:** ${course.data.term} · ${course.data.location}`,
    `- **Instructor:** ${course.data.instructor}`,
    `- **Schedule:** ${course.data.schedule}`,
    `- **Prerequisites:** ${course.data.prerequisites}`,
    `- **Course Website:** ${course.data.courseUrl}`,
    ...(course.data.youtubePlaylistUrl ? [`- **YouTube Lectures:** ${course.data.youtubePlaylistUrl}`] : []),
    ...(course.data.legacyCourseUrl ? [`- **Course GitHub Repo:** ${course.data.legacyCourseUrl}`] : []),
    ...(course.data.piazzaUrl ? [`- **Piazza Archive:** ${course.data.piazzaUrl}`] : []),
    '',
    '## Impact Metrics',
    ...course.data.metrics.map((m) => `- **${m.label}:** ${m.value}`),
    '',
    (course.body || '').trim(),
  ];
  return `${lines.join('\n')}\n`;
}

export function generateTeachingIndexMarkdown(courses: TeachingEntry[]): string {
  const lines: string[] = [
    `# Teaching — ${profile.name}`,
    '',
    `> University lecturing, curriculum design, and open-source educational initiatives by ${profile.name}.`,
    '',
  ];
  for (const course of courses) {
    lines.push(`## [${course.data.title}](${absoluteUrl(teachingUrl(course.data.slug))})`);
    lines.push(`*${course.data.courseType} · ${course.data.institution} · ${course.data.term}*`);
    lines.push('');
    lines.push(course.data.excerpt);
    lines.push('');
    lines.push(
      `- **Course Site:** ${course.data.courseUrl}`,
      ...(course.data.youtubePlaylistUrl ? [`- **YouTube Lectures:** ${course.data.youtubePlaylistUrl}`] : []),
      `- **Markdown Version:** ${absoluteUrl(teachingMarkdownUrl(course.data.slug))}`,
    );
    lines.push('');
  }
  return `${lines.join('\n')}\n`;
}

export function generateTermsMarkdown(): string {
  return `# Terms & Privacy Policy — ${profile.name}

> Privacy statement and usage terms for ${siteConfig.domain}.

## Privacy Policy

The privacy of visitors to ${siteConfig.domain} is important. I will never sell or share your email address or personal information with third parties without your direct consent.

### Edge & Access Logs

Standard infrastructure logs (Cloudflare edge / web server logs) record non-personally-identifying request metadata such as timestamp, requested path, HTTP status, referring page, user-agent, and approximate network routing information for security, performance, and reliability diagnostics.

### Analytics

This site may use Google Analytics (GA4) to understand aggregate readership trends. You can review the [Google Analytics Privacy Policy](https://policies.google.com/privacy).

### AI Crawlers & Automated Access

Public content, Markdown mirrors, structured JSON endpoints, and the read-only MCP endpoint on ${siteConfig.domain} are intentionally made available for indexing, citation, and retrieval by search engines and AI assistants with attribution to ${profile.name} (${siteConfig.url}).
`;
}

export function generateLlmsTxt(
  publications: PublicationEntry[],
  teaching: TeachingEntry[],
): string {
  const lines: string[] = [
    `# ${profile.name}`,
    '',
    `> ${profile.shortBio}`,
    '',
    'This site is dual-optimized for humans and AI agents. Every HTML page supports HTTP `Accept: text/markdown` content negotiation and has a direct `.md` mirror. For complete single-request context, fetch `/llms-full.txt`.',
    '',
    '## Core Pages',
    `- [Home & Bio](${siteConfig.url}/index.md): Executive summary, Waymo/Meta AI/DeepMind/Google career highlights, press coverage, and operating principles.`,
    `- [Experience & CV](${siteConfig.url}/experience.md): Complete work history, quantified engineering impact, skills matrix, and Stanford/Harvard education.`,
    `- [Publications Index](${siteConfig.url}/publications.md): All ${publications.length} research papers and systems publications with citations and links.`,
    `- [Teaching](${siteConfig.url}/teaching.md): Visiting Faculty curriculum and lecture materials from North Carolina A&T (COMP285).`,
    '',
    '## Structured Data & Agent Protocols',
    `- [Full Site Dossier](${siteConfig.url}/llms-full.txt): Complete site contents, full abstracts, and BibTeX in a single Markdown document.`,
    `- [JSON Resume](${siteConfig.url}/resume.json): Machine-readable career, education, skills, and publications conforming to JSON Resume v1.`,
    `- [Publications JSON](${siteConfig.url}/publications.json): Typed JSON array of all ${publications.length} publications with DOI/arXiv IDs, abstracts, and BibTeX.`,
    `- [BibTeX Bibliography](${siteConfig.url}/publications.bib): Complete BibTeX file for all publications.`,
    `- [A2A Agent Card](${siteConfig.url}/.well-known/agent-card.json): Agent2Agent capability discovery document.`,
    `- [MCP Server Card](${siteConfig.url}/.well-known/mcp/server-card.json): Model Context Protocol server metadata (Streamable HTTP endpoint at \`${siteConfig.url}/mcp\`).`,
    '',
    '## Publications (Markdown)',
    ...publications.map(
      (pub) =>
        `- [${pub.data.title} (${pub.data.venue}, ${pub.data.date.getUTCFullYear()})](${absoluteUrl(publicationMarkdownUrl(pub.data.slug))}): ${pub.data.excerpt}`,
    ),
    '',
    '## Teaching (Markdown)',
    ...teaching.map(
      (course) =>
        `- [${course.data.title}](${absoluteUrl(teachingMarkdownUrl(course.data.slug))}): ${course.data.excerpt}`,
    ),
    '',
    '## Optional',
    `- [Terms & Privacy](${siteConfig.url}/terms.md): Site privacy policy and automated crawler permissions.`,
    `- [Atom Feed](${siteConfig.url}/feed.xml): XML feed of publications and teaching.`,
    `- [XML Sitemap](${siteConfig.url}/sitemap-index.xml): Canonical crawler sitemap.`,
  ];
  return `${lines.join('\n')}\n`;
}

export function generateLlmsFullTxt(
  publications: PublicationEntry[],
  teaching: TeachingEntry[],
): string {
  const sections: string[] = [
    `# ${profile.name} — Complete Dossier (llms-full.txt)`,
    '',
    `> Source: ${siteConfig.url} · Last updated: ${siteConfig.lastUpdated}`,
    '',
    '---',
    '',
    generateHomeMarkdown(publications, teaching).trim(),
    '',
    '---',
    '',
    generateExperienceMarkdown(publications, teaching).trim(),
    '',
    '---',
    '',
    '# Complete Publications Archive (Full Abstracts & BibTeX)',
    '',
    ...publications.flatMap((pub) => [generatePublicationMarkdown(pub).trim(), '', '---', '']),
    '# Complete Teaching Archive',
    '',
    ...teaching.flatMap((course) => [generateCourseMarkdown(course).trim(), '']),
  ];
  return `${sections.join('\n')}\n`;
}

export function generateResumeJson(publications: PublicationEntry[]) {
  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: profile.name,
      label: profile.role,
      image: absoluteUrl(profile.avatar),
      email: profile.email,
      url: siteConfig.url,
      summary: profile.shortBio,
      location: {
        city: profile.location.city,
        region: profile.location.region,
        countryCode: profile.location.country,
      },
      profiles: profile.socials.map((s) => ({
        network: s.label,
        username: s.handle,
        url: s.url,
      })),
    },
    work: profile.experience.map((exp) => ({
      name: exp.company,
      position: exp.role,
      ...(exp.companyUrl ? { url: exp.companyUrl } : {}),
      startDate: exp.startDate,
      ...(exp.endDate ? { endDate: exp.endDate } : {}),
      summary: exp.summary,
      highlights: exp.highlights,
    })),
    education: profile.education.map((edu) => ({
      institution: edu.institution,
      ...(edu.url ? { url: edu.url } : {}),
      area: edu.field,
      studyType: edu.degree,
      endDate: edu.graduationYear,
      ...(edu.gpa ? { score: edu.gpa } : {}),
    })),
    awards: [
      ...profile.patents.map((p) => ({
        title: p.title,
        awarder: 'US Patent Application (Pending)',
        date: p.filedYear,
        summary: p.role,
      })),
      { title: 'Community Impact Award', awarder: 'Stanford University', date: '2020' },
      {
        title: 'Google Spot Bonus',
        awarder: 'Google',
        date: '2018-12',
        summary: 'Recognized for YouTube GDPR privacy compliance contributions.',
      },
      {
        title: 'Google Peer Bonuses (3x)',
        awarder: 'Google',
        summary:
          'Recognized across 2018–2019 for automating ad hoc analytics table onboarding in Procella, advising on cross-team table storage-format integration, and co-mentoring an intern.',
      },
      { title: 'Phi Beta Kappa', awarder: 'Harvard University', date: '2016' },
      { title: 'Harvard Detur Book Prize', awarder: 'Harvard University' },
      { title: 'John Harvard Scholar', awarder: 'Harvard University' },
      { title: 'Valedictorian', awarder: 'Nacogdoches High School', date: '2012' },
    ],
    publications: publications.map((pub) => ({
      name: pub.data.title,
      publisher: pub.data.venueFull || pub.data.venue,
      releaseDate: formatIsoDate(pub.data.date),
      url: pub.data.paperUrl || absoluteUrl(publicationUrl(pub.data.slug)),
      summary: pub.data.excerpt,
    })),
    skills: profile.skills.flatMap((group) =>
      group.subgroups.map((sub) => ({
        name: `${group.category} — ${sub.label}`,
        keywords: sub.items,
      })),
    ),
    meta: {
      canonical: `${siteConfig.url}/resume.json`,
      version: 'v1.0.0',
      lastModified: `${siteConfig.lastUpdated}T00:00:00Z`,
    },
  };
}

export function generatePublicationsJson(publications: PublicationEntry[]) {
  return {
    author: profile.name,
    url: `${siteConfig.url}/publications/`,
    googleScholar: profile.socials.find((s) => s.id === 'scholar')?.url,
    count: publications.length,
    generatedAt: siteConfig.lastUpdated,
    publications: publications.map((pub) => ({
      slug: pub.data.slug,
      title: pub.data.title,
      authors: pub.data.authors,
      etAl: pub.data.etAl,
      authorsFormatted: formatAuthors(pub.data.authors, pub.data.etAl),
      date: formatIsoDate(pub.data.date),
      year: pub.data.date.getUTCFullYear(),
      venue: pub.data.venue,
      venueFull: pub.data.venueFull || pub.data.venue,
      venueType: pub.data.venueType,
      featured: pub.data.featured,
      impactNote: pub.data.impactNote || null,
      tags: pub.data.tags,
      excerpt: pub.data.excerpt,
      abstract: (pub.body || pub.data.excerpt).trim(),
      canonicalUrl: absoluteUrl(publicationUrl(pub.data.slug)),
      markdownUrl: absoluteUrl(publicationMarkdownUrl(pub.data.slug)),
      paperUrl: pub.data.paperUrl || null,
      pdfUrl: pub.data.pdfUrl ? absoluteUrl(pub.data.pdfUrl) : null,
      codeUrl: pub.data.codeUrl || null,
      dblpUrl: pub.data.dblpUrl || null,
      doi: pub.data.doi || null,
      arxivId: pub.data.arxivId || null,
      citation: pub.data.citation,
      bibtexKey: pub.data.bibtexKey,
      bibtex: pub.data.bibtex.trim(),
    })),
  };
}

export function generatePublicationsBib(publications: PublicationEntry[]): string {
  return `${publications.map((pub) => pub.data.bibtex.trim()).join('\n\n')}\n`;
}

export function generateAgentCardJson() {
  return {
    name: `${profile.name} — Portfolio & Research Agent`,
    description: `Read-only discovery and structured retrieval interface for ${profile.name} (${profile.role} at ${profile.currentEmployer.name}, ex-Meta AI, DeepMind, Google). Exposes career history, research papers, BibTeX citations, teaching materials, and Markdown mirrors.`,
    url: `${siteConfig.url}/mcp`,
    version: '2.0.0',
    documentationUrl: `${siteConfig.url}/llms.txt`,
    provider: {
      organization: profile.name,
      url: siteConfig.url,
    },
    capabilities: {
      streaming: false,
      pushNotifications: false,
      stateTransitionHistory: false,
    },
    defaultInputModes: ['application/json', 'text/plain'],
    defaultOutputModes: ['application/json', 'text/markdown', 'text/plain'],
    supportedInterfaces: [
      {
        protocol: 'mcp',
        transport: 'streamable-http',
        protocolVersion: '2025-03-26',
        url: `${siteConfig.url}/mcp`,
      },
      {
        protocol: 'http-content-negotiation',
        accept: 'text/markdown',
        url: siteConfig.url,
      },
      {
        protocol: 'llms-txt',
        url: `${siteConfig.url}/llms.txt`,
        fullUrl: `${siteConfig.url}/llms-full.txt`,
      },
      {
        protocol: 'json-resume',
        url: `${siteConfig.url}/resume.json`,
      },
    ],
    skills: [
      {
        id: 'get_profile',
        name: 'Get Profile & Bio',
        description: 'Retrieve biography, current Waymo role (world models, transformers, simulation), impact metrics, operating principles, and verified links.',
        tags: ['profile', 'bio', 'identity'],
      },
      {
        id: 'get_experience',
        name: 'Query Experience & Education',
        description: 'Retrieve career history (Waymo, Meta AI, DeepMind, Google, Okta, Harvard), skills, and Stanford/Harvard education.',
        tags: ['resume', 'career', 'cv'],
      },
      {
        id: 'search_publications',
        name: 'Search Research Publications',
        description: 'Filter publications by keyword, venue, tag, or year and retrieve abstracts, PDFs, DOIs, and BibTeX.',
        tags: ['research', 'papers', 'bibtex', 'ml'],
      },
      {
        id: 'get_teaching',
        name: 'Get Teaching Materials',
        description: 'Retrieve COMP285: Algorithm Foundations for AI and Cybersecurity course overview, syllabus, and links.',
        tags: ['teaching', 'algorithms', 'ncat'],
      },
      {
        id: 'get_full_dossier',
        name: 'Fetch Complete Markdown Dossier',
        description: 'Retrieve the full token-efficient Markdown representation of luisperez.me (equivalent to /llms-full.txt).',
        tags: ['llms-txt', 'markdown', 'dossier'],
      },
    ],
  };
}

export function generateMcpServerCardJson() {
  return {
    name: 'luisperez-me',
    title: `${profile.name} — Personal & Research MCP Server`,
    version: '2.0.0',
    description: `Read-only Model Context Protocol server exposing structured biography, career history, research publications (with BibTeX), and teaching materials for ${profile.name}.`,
    websiteUrl: siteConfig.url,
    transport: {
      type: 'streamable-http',
      endpoint: `${siteConfig.url}/mcp`,
    },
    authentication: {
      required: false,
      type: 'none',
    },
    capabilities: {
      tools: true,
      resources: true,
      prompts: false,
    },
    tools: [
      'get_profile',
      'get_experience',
      'search_publications',
      'get_publication',
      'get_teaching',
      'get_full_dossier',
    ],
    resources: [
      'luisperez://llms.txt',
      'luisperez://llms-full.txt',
      'luisperez://resume.json',
      'luisperez://publications.json',
      'luisperez://publications.bib',
    ],
  };
}

export function generateRobotsTxt(): string {
  return `# Welcome, search engines and AI agents!
# Curated LLM index: ${siteConfig.url}/llms.txt
# Complete dossier:  ${siteConfig.url}/llms-full.txt
# JSON Resume:       ${siteConfig.url}/resume.json
# MCP endpoint:      ${siteConfig.url}/mcp
# Agent Card:        ${siteConfig.url}/.well-known/agent-card.json

User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: Anthropic-AI
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

Content-Signal: ai-train=yes, search=yes, ai-input=yes

Sitemap: ${siteConfig.url}/sitemap-index.xml
`;
}

export function generateAtomFeed(
  publications: PublicationEntry[],
  teaching: TeachingEntry[],
): string {
  const items = [
    ...publications.map((pub) => ({
      id: absoluteUrl(publicationUrl(pub.data.slug)),
      title: pub.data.title,
      url: absoluteUrl(publicationUrl(pub.data.slug)),
      updated: pub.data.date.toISOString(),
      summary: pub.data.excerpt,
      category: pub.data.venue,
    })),
    ...teaching.map((course) => ({
      id: absoluteUrl(teachingUrl(course.data.slug)),
      title: course.data.title,
      url: absoluteUrl(teachingUrl(course.data.slug)),
      updated: course.data.date.toISOString(),
      summary: course.data.excerpt,
      category: 'Teaching',
    })),
  ].sort((a, b) => new Date(b.updated).getTime() - new Date(a.updated).getTime());

  const latest = items[0]?.updated || `${siteConfig.lastUpdated}T00:00:00.000Z`;

  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(siteConfig.title)}</title>
  <subtitle>${escapeXml(siteConfig.description)}</subtitle>
  <link href="${siteConfig.url}/feed.xml" rel="self" type="application/atom+xml" />
  <link href="${siteConfig.url}/" rel="alternate" type="text/html" />
  <id>${siteConfig.url}/</id>
  <updated>${latest}</updated>
  <author>
    <name>${escapeXml(profile.name)}</name>
    <email>${escapeXml(profile.email)}</email>
    <uri>${siteConfig.url}</uri>
  </author>
${items
  .map(
    (item) => `  <entry>
    <title>${escapeXml(item.title)}</title>
    <link href="${escapeXml(item.url)}" rel="alternate" type="text/html" />
    <id>${escapeXml(item.id)}</id>
    <updated>${item.updated}</updated>
    <category term="${escapeXml(item.category)}" />
    <summary>${escapeXml(item.summary)}</summary>
  </entry>`,
  )
  .join('\n')}
</feed>
`;
}
