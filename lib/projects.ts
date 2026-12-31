import projectsJson from "@/config/projects.json";

export type ProjectType = {
  key: string;
  label: string;
};

export type ProjectFeature = {
  title: string;
  text: string;
};

export type ProjectResult = {
  value: string;
  label: string;
};

export type ProjectDetail = {
  placeholder: boolean;
  platform: string;
  summary: string;
  duration: string;
  facts: {
    client: string;
    service: string;
    timeline: string | null;
    platforms: string;
  };
  problem: { title: string; text: string };
  solution: { title: string; text: string };
  features: ProjectFeature[];
  results: ProjectResult[];
  stack: string[];
  screenshots: string[];
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  description: string;
  year: string;
  status?: string;
  duration: string;
  tint: string;
  videoReady: boolean;
  hasMobileVersions: boolean;
  liveUrl: string | null;
  storeUrl?: string;
  placeholder: boolean;
  detail: ProjectDetail;
};

export type ProjectMedia = {
  preview: string;
  full: string;
  poster: string;
  fullMobile?: string;
};

type ProjectsConfig = {
  types: ProjectType[];
  projects: Project[];
};

const config: ProjectsConfig = projectsJson;

export const PROJECT_TYPES = config.types;
export const PROJECTS = config.projects;

export function getUsedProjectTypes(types: ProjectType[], projects: Project[]): ProjectType[] {
  return types.filter((type) => projects.some((project) => project.type === type.key));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getProjectTypeLabel(typeKey: string): string {
  return PROJECT_TYPES.find((type) => type.key === typeKey)?.label ?? typeKey;
}

export function getProjectHref(slug: string): string {
  return `/projects/${slug}`;
}

export function getProjectAssetPath(slug: string, fileName: string): string {
  return `/videos/projects/${slug}/${fileName}`;
}

export function getProjectMedia(project: Project): ProjectMedia | undefined {
  if (!project.videoReady) {
    return undefined;
  }
  const media: ProjectMedia = {
    preview: getProjectAssetPath(project.slug, "preview.mp4"),
    full: getProjectAssetPath(project.slug, "full.mp4"),
    poster: getProjectAssetPath(project.slug, "poster.jpg"),
  };
  if (!project.hasMobileVersions) {
    return media;
  }
  return { ...media, fullMobile: getProjectAssetPath(project.slug, "full-mobile.mp4") };
}
