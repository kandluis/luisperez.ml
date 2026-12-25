import { profile, siteConfig } from '../data/profile';
import {
  absoluteUrl,
  formatIsoDate,
  publicationUrl,
  teachingUrl,
  type PublicationEntry,
  type TeachingEntry,
} from './content';

export interface CitationMetaTag {
  name: string;
  content: string;
}

export function buildPersonEntity() {
  return {
    '@type': 'Person',
    '@id': `${siteConfig.url}/#person`,
    name: profile.name,
    alternateName: profile.fullName,
    givenName: profile.givenName,
    familyName: profile.familyName,
    jobTitle: profile.role,
    description: profile.shortBio,
    url: siteConfig.url,
    email: `mailto:${profile.email}`,
    image: absoluteUrl(profile.avatar),
    homeLocation: {
      '@type': 'Place',
      name: profile.location.display,
      address: {
        '@type': 'PostalAddress',
        addressLocality: profile.location.city,
        addressRegion: profile.location.region,
        addressCountry: profile.location.country,
      },
    },
    worksFor: {
      '@type': 'Organization',
      name: profile.currentEmployer.name,
      url: profile.currentEmployer.url,
      parentOrganization: {
        '@type': 'Organization',
        name: profile.currentEmployer.parent,
      },
    },
    alumniOf: profile.education
      .filter((edu) => edu.institution.includes('University'))
      .map((edu) => ({
        '@type': 'CollegeOrUniversity',
        name: edu.institution,
        ...(edu.url ? { sameAs: edu.url } : {}),
      })),
    knowsAbout: profile.knowsAbout,
    sameAs: profile.socials.map((s) => s.url),
  };
}

export function buildHomeJsonLd(publications: PublicationEntry[]) {
  const person = buildPersonEntity();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: siteConfig.locale,
        publisher: { '@id': `${siteConfig.url}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        dateModified: siteConfig.lastUpdated,
        isPartOf: { '@id': `${siteConfig.url}/#website` },
        mainEntity: { '@id': `${siteConfig.url}/#person` },
      },
      {
        ...person,
        workExample: publications
          .filter((p) => p.data.featured)
          .map((p) => ({
            '@type': 'ScholarlyArticle',
            name: p.data.title,
            url: absoluteUrl(publicationUrl(p.data.slug)),
            datePublished: formatIsoDate(p.data.date),
            sameAs: p.data.paperUrl,
          })),
      },
    ],
  };
}

export function buildExperienceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${siteConfig.url}/experience/#page`,
        url: `${siteConfig.url}/experience/`,
        name: `Experience & CV — ${profile.name}`,
        description: `Career history, education, technical skills, and leadership experience of ${profile.name}.`,
        dateModified: siteConfig.lastUpdated,
        mainEntity: { '@id': `${siteConfig.url}/#person` },
      },
      {
        ...buildPersonEntity(),
        hasOccupation: profile.experience.map((exp) => ({
          '@type': 'Occupation',
          name: `${exp.role} at ${exp.company}`,
          description: exp.summary,
        })),
      },
    ],
  };
}

export function buildPublicationsIndexJsonLd(publications: PublicationEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteConfig.url}/publications/#page`,
    url: `${siteConfig.url}/publications/`,
    name: `Publications — ${profile.name}`,
    description: `Research publications, preprints, and systems papers authored by ${profile.name}.`,
    author: { '@id': `${siteConfig.url}/#person`, '@type': 'Person', name: profile.name, url: siteConfig.url },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: publications.length,
      itemListElement: publications.map((pub, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: buildScholarlyArticleEntity(pub),
      })),
    },
  };
}

export function buildScholarlyArticleEntity(pub: PublicationEntry) {
  const canonical = absoluteUrl(publicationUrl(pub.data.slug));
  const identifiers: Array<Record<string, string>> = [];
  if (pub.data.doi) {
    identifiers.push({
      '@type': 'PropertyValue',
      propertyID: 'DOI',
      value: pub.data.doi,
    });
  }
  if (pub.data.arxivId) {
    identifiers.push({
      '@type': 'PropertyValue',
      propertyID: 'arXiv',
      value: pub.data.arxivId,
    });
  }

  return {
    '@type': 'ScholarlyArticle',
    '@id': `${canonical}#article`,
    headline: pub.data.title,
    name: pub.data.title,
    url: canonical,
    datePublished: formatIsoDate(pub.data.date),
    description: pub.data.excerpt,
    abstract: pub.body?.trim() || pub.data.excerpt,
    keywords: pub.data.tags,
    inLanguage: 'en',
    author: pub.data.authors.map((name) =>
      name.includes('Perez')
        ? {
            '@type': 'Person',
            '@id': `${siteConfig.url}/#person`,
            name: profile.name,
            url: siteConfig.url,
            sameAs: profile.socials.map((s) => s.url),
          }
        : {
            '@type': 'Person',
            name,
          },
    ),
    isPartOf: {
      '@type': pub.data.venueType === 'journal' ? 'Periodical' : 'PublicationEvent',
      name: pub.data.venueFull || pub.data.venue,
    },
    ...(pub.data.paperUrl ? { sameAs: pub.data.paperUrl } : {}),
    ...(pub.data.pdfUrl
      ? {
          encoding: {
            '@type': 'MediaObject',
            contentUrl: absoluteUrl(pub.data.pdfUrl),
            encodingFormat: 'application/pdf',
          },
        }
      : {}),
    ...(identifiers.length > 0 ? { identifier: identifiers } : {}),
    citation: pub.data.citation,
  };
}

export function buildPublicationPageJsonLd(pub: PublicationEntry) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildScholarlyArticleEntity(pub),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'Publications', item: `${siteConfig.url}/publications/` },
          { '@type': 'ListItem', position: 3, name: pub.data.title, item: absoluteUrl(publicationUrl(pub.data.slug)) },
        ],
      },
    ],
  };
}

export function buildCitationMetaTags(pub: PublicationEntry): CitationMetaTag[] {
  const tags: CitationMetaTag[] = [
    { name: 'citation_title', content: pub.data.title },
    ...pub.data.authors.map((author) => ({ name: 'citation_author', content: author })),
    { name: 'citation_publication_date', content: formatIsoDate(pub.data.date).replace(/-/g, '/') },
    { name: 'citation_public_url', content: absoluteUrl(publicationUrl(pub.data.slug)) },
  ];

  if (pub.data.venueType === 'conference') {
    tags.push({ name: 'citation_conference_title', content: pub.data.venueFull || pub.data.venue });
  } else if (pub.data.venueType === 'journal') {
    tags.push({ name: 'citation_journal_title', content: pub.data.venueFull || pub.data.venue });
  } else {
    tags.push({ name: 'citation_technical_report_institution', content: pub.data.venueFull || pub.data.venue });
  }

  if (pub.data.pdfUrl) {
    tags.push({ name: 'citation_pdf_url', content: absoluteUrl(pub.data.pdfUrl) });
  }
  if (pub.data.doi) {
    tags.push({ name: 'citation_doi', content: pub.data.doi });
  }
  if (pub.data.arxivId) {
    tags.push({ name: 'citation_arxiv_id', content: pub.data.arxivId });
  }
  return tags;
}

export function buildCourseJsonLd(course: TeachingEntry) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${absoluteUrl(teachingUrl(course.data.slug))}#course`,
    name: course.data.title,
    courseCode: course.data.courseCode,
    description: course.data.excerpt,
    url: absoluteUrl(teachingUrl(course.data.slug)),
    sameAs: course.data.courseUrl,
    educationalLevel: course.data.courseType,
    inLanguage: 'en',
    provider: {
      '@type': 'CollegeOrUniversity',
      name: course.data.institution,
      sameAs: 'https://www.ncat.edu/',
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      location: course.data.location,
      instructor: {
        '@type': 'Person',
        '@id': `${siteConfig.url}/#person`,
        name: profile.name,
        url: siteConfig.url,
      },
    },
  };
}
