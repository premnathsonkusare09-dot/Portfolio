export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    category: 'Programming Languages',
    description: 'Core languages for systems logic, application engineering, and problem solving.',
    items: ['Python', 'C', 'C++', 'Java'],
  },
  {
    id: 'web-development',
    category: 'Web Development',
    description: 'Modern client-side architecture, semantic markup, and responsive UI systems.',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend-development',
    category: 'Backend Development',
    description: 'API design, server-side business logic, and scalable Python web frameworks.',
    items: ['FastAPI', 'Django'],
  },
  {
    id: 'databases',
    category: 'Databases',
    description: 'Relational data modeling, querying, and structured application persistence.',
    items: ['SQL', 'PostgreSQL'],
  },
  {
    id: 'ai-ml',
    category: 'AI and Machine Learning',
    description: 'Applied machine learning, language intelligence, and generative AI workflows.',
    items: [
      'Machine Learning',
      'Natural Language Processing',
      'Generative AI',
      'Large Language Models',
      'Retrieval-Augmented Generation',
    ],
  },
  {
    id: 'computer-science',
    category: 'Computer Science',
    description: 'Algorithmic reasoning and structured problem-solving foundations.',
    items: ['Data Structures and Algorithms using Python'],
  },
  {
    id: 'development-tools',
    category: 'Development Tools',
    description: 'Version control, IDEs, and scientific Python environments.',
    items: [
      'Git',
      'GitHub',
      'Visual Studio Code',
      'Eclipse',
      'Anaconda',
      'Jupyter Notebook',
    ],
  },
];
