import raw from '../data/projects.json';

export interface Project {
	name: string;
	slug: string;
	kind: string;
	summary: string;
	tags?: string[];
	logo?: string;
	body: string[];
	url?: string;
	/** Hidden projects stay in the data but are excluded from the site. */
	hidden?: boolean;
}

export type ProjectGroup = 'Apps & tools' | 'Small projects';

export interface ProjectEntry extends Project {
	group: ProjectGroup;
}

const apps = (raw.apps as Project[]).filter((project) => !project.hidden);
const smallProjects = (raw.smallProjects as Project[]).filter((project) => !project.hidden);

export const visibleProjects: ProjectEntry[] = [
	...apps.map((project) => ({ ...project, group: 'Apps & tools' as const })),
	...smallProjects.map((project) => ({ ...project, group: 'Small projects' as const }))
];

export const visibleProjectCount = visibleProjects.length;

export { apps, smallProjects };

/**
 * Called inside getStaticPaths so the data is resolved at build time without
 * relying on module scope being preserved in the prerender chunk.
 */
export function getVisibleProjects(): ProjectEntry[] {
	return [
		...(raw.apps as Project[])
			.filter((project) => !project.hidden)
			.map((project) => ({ ...project, group: 'Apps & tools' as const })),
		...(raw.smallProjects as Project[])
			.filter((project) => !project.hidden)
			.map((project) => ({ ...project, group: 'Small projects' as const }))
	];
}
