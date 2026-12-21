export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  duration: string;
  expectedCompletion: string;
  projectContext: string;
  responsibilities: string[];
  technologies: string[];
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'bootcoding',
    company: 'Bootcoding Pvt. Ltd.',
    role: 'Python Developer Intern',
    duration: 'Current',
    expectedCompletion: '',
    projectContext: '',
    responsibilities: [],
    technologies: [],
  },
];
