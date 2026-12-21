export interface InfoCard {
  label: string;
  value: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Premnath M. Sonkusre',
  initials: 'PMS',
  logoText: 'PMS.',
  title: 'Python Full-Stack Developer | AI/ML Engineer',
  heroHeading: "Hi, I'm Premnath M. Sonkusre",
  heroHeadline: 'Building Intelligent Software for Real-World Problems.',
  heroDescription:
    'Computer Science and Engineering student passionate about Python development, full-stack engineering, and building practical AI-powered applications.',
  location: 'Nagpur, Maharashtra, India',
  email: 'premnathsonkusre@gmail.com',
  linkedin: 'https://www.linkedin.com/in/premnath-sonkusre-226108324/',
  github: 'https://github.com/premnathsonkusare09-dot',
  photoPath: '/images/profile.jpg',
  resumePath: '/files/Premnath_M_Sonkusre_Resume.pdf',
  resumeFileName: 'Premnath_M_Sonkusre_Resume.pdf',
  aboutParagraphs: [
    'I am a Computer Science and Engineering undergraduate at Priyadarshini Bhagwati College of Engineering, affiliated with Rashtrasant Tukadoji Maharaj Nagpur University.',
    'I am interested in Python Full-Stack Development, Artificial Intelligence, Machine Learning, and Generative AI.',
    'I am currently working as a Python Developer Intern at Bootcoding Pvt. Ltd.',
    'My goal is to build useful, scalable applications that solve practical problems using software engineering and artificial intelligence.',
  ],
  aboutHighlights: [
    { label: 'Education', value: 'B.Tech CSE' },
    { label: 'Current Role', value: 'Python Developer Intern' },
    { label: 'Main Interest', value: 'Full-Stack + AI/ML' },
    { label: 'Location', value: 'Nagpur, Maharashtra, India' },
  ] as InfoCard[],
  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Computer Science and Engineering',
    college: 'Priyadarshini Bhagwati College of Engineering',
    university: 'Rashtrasant Tukadoji Maharaj Nagpur University',
    status: '3rd Year – 6th Semester',
    expectedGraduation: '2028',
    cgpa: '8.5',
  },
  contactHeading: "Let's Build Something Meaningful.",
  contactDescription:
    "I'm always interested in connecting with developers, engineers, mentors, and organizations working on software development and AI-driven solutions.",
};
