export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  /** Add a verified credential URL only when available. */
  certificateUrl?: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL',
  },
  {
    id: 'nptel-llm',
    title: 'Introduction to Large Language Models',
    issuer: 'NPTEL',
  },
  {
    id: 'bootcoding-fullstack',
    title: 'Full Stack Development and Job-Ready Course',
    issuer: 'Bootcoding Institute',
  },
];
