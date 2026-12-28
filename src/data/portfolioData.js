export const SITE_META = {
  brandName: 'Mohith',
  name: 'Mohith Gullapalli',
  role: 'Software Developer',
  university: 'KL University',
  degree: 'B.Tech Computer Science and Engineering',
  githubUrl: 'https://github.com/Gullapallimohith',
  githubHandle: 'Gullapallimohith',
  linkedinUrl: 'https://www.linkedin.com/in/gullapalli-mohith-387221458/',
  linkedinHandle: 'gullapalli-mohith-387221458',
  email: 'mohith.gullapalli@gmail.com',
  resumeUrl: '/Mohith_Gullapalli_Resume.pdf',
  resumeFileName: 'Mohith_Gullapalli_Resume.pdf',
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
]

export const WHO_I_AM = {
  eyebrow: 'About Me',
  shortBio:
    'B.Tech Computer Science and Engineering student at KL University building full-stack web applications and smart-contract verification flows.',
  extendedBio:
    'I focus on writing maintainable full-stack code across modern React interfaces, structured Java and Python backend services, relational SQL databases, and Solidity smart contracts.',
  tags: [
    'B.Tech CSE',
    'KL University',
    'React & TypeScript',
    'Spring Boot & FastAPI',
    'MySQL & PostgreSQL',
    'Solidity',
  ],
  educationTable: [
    {
      institution: 'KL University',
      program: 'B.Tech Computer Science & Engineering',
      status: 'Current Student',
    },
    {
      institution: 'Core Focus',
      program: 'Full-Stack Web & Relational Databases',
      status: 'React, Spring Boot, FastAPI',
    },
    {
      institution: 'Applied Systems',
      program: 'Smart Contracts & Container Tooling',
      status: 'Solidity, Docker, Git',
    },
  ],
  photoSrc: '/profile.jpg',
}

export const PROCESS_STEPS = [
  {
    id: 'understand',
    step: '01',
    icon: 'understand',
    title: 'Understand',
    description:
      'Break down core requirements, user workflows, and project constraints before selecting the stack.',
  },
  {
    id: 'design',
    step: '02',
    icon: 'design',
    title: 'Design',
    description:
      'Structure relational schemas, API endpoints, and responsive component layouts with clear hierarchy.',
  },
  {
    id: 'build',
    step: '03',
    icon: 'build',
    title: 'Build',
    description:
      'Implement frontend interfaces, backend services, SQL persistence, and Solidity verification logic.',
  },
  {
    id: 'test',
    step: '04',
    icon: 'test',
    title: 'Test',
    description:
      'Verify API behavior, responsive layouts, accessibility, and production builds before shipping.',
  },
]

export const CAPABILITIES = [
  {
    id: 'frontend',
    icon: 'frontend',
    title: 'Frontend',
    description:
      'Responsive single-page applications and clean UI prototypes with accessible markup and predictable state.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'CSS'],
  },
  {
    id: 'backend',
    icon: 'backend',
    title: 'Backend',
    description:
      'Structured REST APIs, request validation, and business logic across Java and Python frameworks.',
    tags: ['Java', 'Spring Boot', 'Python', 'FastAPI'],
  },
  {
    id: 'databases',
    icon: 'databases',
    title: 'Databases',
    description:
      'Normalized relational data modeling, structured queries, and reliable persistence for application records.',
    tags: ['PostgreSQL', 'MySQL'],
  },
  {
    id: 'contracts',
    icon: 'contracts',
    title: 'Smart Contracts',
    description:
      'Tamper-evident credential registration and on-chain verification paired with containerized local workflows.',
    tags: ['Solidity', 'Docker', 'Git'],
  },
]

export const ORBIT_SKILLS = [
  { id: 'react', name: 'React', category: 'Frontend', orbit: 'inner' },
  { id: 'typescript', name: 'TypeScript', category: 'Language', orbit: 'inner' },
  { id: 'python', name: 'Python', category: 'Language', orbit: 'inner' },
  { id: 'java', name: 'Java', category: 'Language', orbit: 'inner' },
  { id: 'springboot', name: 'Spring Boot', category: 'Backend', orbit: 'outer' },
  { id: 'fastapi', name: 'FastAPI', category: 'Backend', orbit: 'outer' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Database', orbit: 'outer' },
  { id: 'mysql', name: 'MySQL', category: 'Database', orbit: 'outer' },
  { id: 'solidity', name: 'Solidity', category: 'Smart Contracts', orbit: 'outer' },
  { id: 'aws', name: 'AWS', category: 'Cloud', orbit: 'outer' },
  { id: 'azure', name: 'Azure', category: 'Cloud', orbit: 'outer' },
  { id: 'docker', name: 'Docker', category: 'Tooling', orbit: 'outer' },
  { id: 'git', name: 'Git', category: 'Version Control', orbit: 'outer' },
]

export const CERTIFICATIONS = [
  {
    id: 'aws-saa',
    code: 'SAA-C03',
    title: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
    issuer: 'Amazon Web Services',
  },
  {
    id: 'aws-clf',
    code: 'CLF-C02',
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'Amazon Web Services',
  },
  {
    id: 'azure-ai-900',
    code: 'AI-900',
    title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
  },
]

export const PROJECTS = [
  {
    id: 'certichain',
    title: 'CertiChain',
    eyebrow: 'Blockchain Verification',
    status: 'In Progress',
    description:
      'Blockchain certificate verification platform designed to issue, register, and verify tamper-evident digital credentials.',
    tech: ['React', 'FastAPI', 'PostgreSQL', 'Solidity'],
    imageSrc: '/projects/certichain.png',
  },
  {
    id: 'smart-budget-tracker',
    title: 'Smart Budget Tracker',
    eyebrow: 'Personal Finance',
    status: 'Full-Stack App',
    description:
      'Personal finance application for recording income, tracking expenses, and managing category budgets in a unified view.',
    tech: ['React', 'Spring Boot', 'MySQL'],
    imageSrc: '/projects/smart-budget-tracker.png',
  },
  {
    id: 'nextstep',
    title: 'NextStep',
    eyebrow: 'Career Platform',
    status: 'Prototype (Sample Data)',
    description:
      'Student career roadmap prototype illustrating structured learning tracks, skill gaps, and milestone prep using sample data.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    imageSrc: '/projects/nextstep.png',
  },
]

export const FAQS = [
  {
    id: 'faq-stack',
    question: 'What technologies do you primarily build with?',
    answer:
      'I build web applications with React, TypeScript, and CSS on the frontend, Spring Boot (Java) and FastAPI (Python) on the backend, MySQL and PostgreSQL for relational data, Solidity for smart contracts, and Docker and Git for development tooling.',
  },
  {
    id: 'faq-certichain',
    question: 'What is CertiChain and what stage is it in?',
    answer:
      'CertiChain is an in-progress blockchain certificate verification project built with React, FastAPI, PostgreSQL, and Solidity to verify digital credential integrity.',
  },
  {
    id: 'faq-budget',
    question: 'How is Smart Budget Tracker structured?',
    answer:
      'Smart Budget Tracker uses a React frontend connected to a Spring Boot REST backend and MySQL database to organize income entries, expenses, and category budgets.',
  },
  {
    id: 'faq-nextstep',
    question: 'Does NextStep connect to live user accounts?',
    answer:
      'NextStep is currently a frontend prototype built with React, TypeScript, and Tailwind CSS that demonstrates student career roadmaps using sample data.',
  },
  {
    id: 'faq-education',
    question: 'What is your academic background?',
    answer:
      'I am currently pursuing a B.Tech in Computer Science and Engineering at KL University.',
  },
  {
    id: 'faq-contact',
    question: 'Where can I view your code or connect with you?',
    answer:
      'You can explore my repositories on GitHub (github.com/Gullapallimohith) or connect with me on LinkedIn via the links in the Contact section below.',
  },
]
