import { error } from '@sveltejs/kit';
import { getProject, projects } from '$lib/data/projects';

export function load({ params }) {
  const project = getProject(params.slug);

  if (!project) {
    error(404, 'Project not found');
  }

  const index = projects.findIndex((item) => item.slug === params.slug);
  const previous = projects[index - 1] ?? projects[projects.length - 1];
  const next = projects[index + 1] ?? projects[0];

  return {
    project,
    previous,
    next
  };
}
