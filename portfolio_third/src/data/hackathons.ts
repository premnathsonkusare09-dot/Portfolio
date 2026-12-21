export interface HackathonEntry {
  id: string;
  name: string;
  project: string;
  contribution: string;
  technologies: string[];
}

export const HACKATHONS: HackathonEntry[] = [
  {
    id: 'rift-2026',
    name: 'RIFT 2026',
    project: 'Prevent Money Laundering',
    contribution: 'Frontend development using React.js.',
    technologies: ['React.js'],
  },
  {
    id: 'manthan4yuva',
    name: 'Manthan4Yuva',
    project: 'Traffic Management System',
    contribution: 'Backend development using Django and AI integration.',
    technologies: ['Django', 'Python', 'AI Integration'],
  },
];
