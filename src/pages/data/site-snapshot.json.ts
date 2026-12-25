import type { APIRoute } from 'astro';
import { profile, siteConfig } from '../../data/profile';
import { absoluteUrl, formatIsoDate, getSortedTeaching, teachingUrl } from '../../lib/content';

export const GET: APIRoute = async () => {
  const courses = await getSortedTeaching();
  const payload = {
    site: siteConfig,
    profile: {
      name: profile.name,
      fullName: profile.fullName,
      role: profile.role,
      headline: profile.headline,
      shortBio: profile.shortBio,
      detailedBioParagraphs: profile.detailedBioParagraphs,
      location: profile.location,
      currentEmployer: profile.currentEmployer,
      email: profile.email,
      socials: profile.socials,
      proofMetrics: profile.proofMetrics,
      focusThemes: profile.focusThemes,
      patents: profile.patents,
      knowsAbout: profile.knowsAbout,
      mission: profile.mission,
      principles: profile.principles,
      highlights: profile.highlights,
      openSourceProjects: profile.openSourceProjects,
      pressCoverage: profile.pressCoverage,
    },
    experience: profile.experience,
    education: profile.education,
    skills: profile.skills,
    teaching: courses.map((c) => ({
      slug: c.data.slug,
      title: c.data.title,
      courseCode: c.data.courseCode,
      courseType: c.data.courseType,
      institution: c.data.institution,
      department: c.data.department,
      term: c.data.term,
      date: formatIsoDate(c.data.date),
      location: c.data.location,
      instructor: c.data.instructor,
      schedule: c.data.schedule,
      prerequisites: c.data.prerequisites,
      courseUrl: c.data.courseUrl,
      legacyCourseUrl: c.data.legacyCourseUrl || null,
      youtubePlaylistUrl: c.data.youtubePlaylistUrl || null,
      piazzaUrl: c.data.piazzaUrl || null,
      canonicalUrl: absoluteUrl(teachingUrl(c.data.slug)),
      excerpt: c.data.excerpt,
      metrics: c.data.metrics,
      body: (c.body || '').trim(),
    })),
  };

  return new Response(JSON.stringify(payload, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
