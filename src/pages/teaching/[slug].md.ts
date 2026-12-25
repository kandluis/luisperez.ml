import type { APIRoute } from 'astro';
import { getSortedTeaching } from '../../lib/content';
import { generateCourseMarkdown } from '../../lib/generators';

export async function getStaticPaths() {
  const courses = await getSortedTeaching();
  return courses.map((course) => ({
    params: { slug: course.data.slug },
    props: { course },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const md = generateCourseMarkdown(props.course);
  return new Response(md, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
