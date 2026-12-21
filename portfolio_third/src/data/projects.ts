export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
}

// Add projects after confirming their implementation and public repository URLs.
export const PROJECTS: ProjectItem[] = [];
