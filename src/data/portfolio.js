export const profile = {
  name: 'Ammar AbuOthman',
  initials: 'AA',
  title: 'Software Engineer',
  subtitle: 'Angular & Node.js | Clean UI & Performance',
  location: 'Amman, Jordan',
  phone: '+962 780335228',
  email: 'Ammar.AbuOthman@outlook.com',
  linkedin: 'https://www.linkedin.com/in/ammarabuothman',
  summary:
    'Frontend engineer with a background in electrical engineering and a genuine love for building clean, performant web interfaces. Currently at Optimum Partners, developing Angular-based applications with a focus on responsive design, reusable components, and close collaboration with UI/UX teams.',
  origin:
    'My EE foundation gives me an edge: I approach frontend problems analytically — thinking about system architecture, performance constraints, and maintainable code from day one.',
  drive:
    "Always learning — whether it's a new framework, a design pattern, or a performance optimization technique. Clean code, great UX, shipped on time.",
};

export const skills = {
  Frontend: [
    { name: 'Angular 17', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'JavaScript ES6+', level: 88 },
    { name: 'React JS', level: 75 },
    { name: 'HTML5', level: 92 },
    { name: 'CSS3 / SCSS', level: 88 },
    { name: 'Bootstrap / Material UI', level: 80 },
    { name: 'EJS', level: 70 },
  ],
  Backend: [
    { name: 'Node.js', level: 78 },
    { name: 'Express.js', level: 75 },
    { name: 'Python / FastAPI', level: 72 },
    { name: 'MongoDB', level: 72 },
    { name: 'REST APIs', level: 85 },
    { name: 'RxJS', level: 80 },
  ],
  Tools: [
    { name: 'Git / GitHub', level: 88 },
    { name: 'Postman', level: 82 },
    { name: 'Figma', level: 70 },
    { name: 'MS Office', level: 85 },
  ],
  Concepts: [
    { name: 'Data Structures & Algorithms', level: 80 },
    { name: 'System Design', level: 72 },
    { name: 'SOLID Principles', level: 82 },
    { name: 'Responsive Design', level: 90 },
    { name: 'Problem Solving', level: 85 },
  ],
};

export const experience = [
  {
    id: 'optimum',
    company: 'Optimum Partners DWC LLC',
    role: 'Software & Quality Engineer',
    period: 'Mar 2025 – Present',
    location: 'Amman, Jordan',
    current: true,
    color: '#58a6ff',
    highlights: [
      'Build and maintain production-grade Angular web applications with responsive layouts and cross-browser compatibility',
      'Collaborate with UI/UX designers to translate Figma mockups into pixel-accurate, accessible frontend components',
      'Improved frontend load performance by refactoring component architecture and applying Angular lazy-loading strategies',
      'Write modular, testable TypeScript code following SOLID principles; reduced code duplication through shared service abstractions',
      'Developed secure, scalable server-side logic and RESTful APIs using Node.js, Express.js, and Python FastAPI',
    ],
    tech: ['Angular 17', 'TypeScript', 'SCSS', 'RxJS', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Git'],
  },
  {
    id: 'extensya',
    company: 'Extensya Company',
    role: 'Customer Service Representative',
    period: 'Nov 2023 – Feb 2024',
    location: 'Jordan',
    current: false,
    color: '#3fb950',
    highlights: [
      'Provided excellent customer support by addressing inquiries and resolving issues promptly',
      'Gained strong communication and interpersonal skills in a dynamic, fast-paced work environment',
    ],
    tech: [],
  },
  {
    id: 'hikma',
    company: 'Hikma Pharmaceuticals',
    role: 'Trainee – Engineering Department',
    period: 'Jun 2021 – Oct 2021',
    location: 'Amman, Jordan',
    current: false,
    color: '#d2a8ff',
    highlights: [
      'Supported maintenance and troubleshooting of engineering systems in a pharmaceutical facility',
      'Worked with low-current systems including CCTV, access control doors, and related infrastructure',
      'Quality control processes and technical documentation directly informed transition into software engineering',
    ],
    tech: ['Low-current Systems', 'Technical Documentation'],
  },
  {
    id: 'marji',
    company: 'Izzat Marji Group',
    role: 'Trainee – Energy & Efficiency',
    period: 'Mar 2021 – Jun 2021',
    location: 'Amman, Jordan',
    current: false,
    color: '#ffa657',
    highlights: [
      'Worked as a sales engineer designing energy systems tailored to customer needs',
      'Created detailed system designs and technical drawings using AutoCAD',
    ],
    tech: ['AutoCAD', 'Energy Systems Design'],
  },
];

export const projects = [
  {
    id: 'hrms',
    name: 'HR Management System',
    description:
      'Comprehensive HR management platform with employee profiles, attendance tracking, leave management, and reporting dashboards. Angular frontend with Python FastAPI backend providing a robust RESTful API layer.',
    icon: '👥',
    color: '#58a6ff',
    category: 'Full Stack',
    tech: ['Angular', 'TypeScript', 'Python', 'FastAPI', 'REST APIs', 'SCSS'],
    highlights: ['Dynamic & responsive UI', 'RESTful API backend', 'Role-based access'],
  },
  {
    id: 'hospital',
    name: 'Medical Hospital System',
    description:
      'Streamlined medical system with patient management, appointment scheduling, and medical records — built entirely with Angular for a highly responsive, accessible frontend interface.',
    icon: '🏥',
    color: '#3fb950',
    category: 'Frontend',
    tech: ['Angular', 'TypeScript', 'SCSS', 'Angular Material', 'REST APIs'],
    highlights: ['Pixel-accurate UI', 'Responsive layouts', 'Accessible components'],
  },
];

export const education = {
  degree: "Bachelor's Degree in Electrical Engineering",
  university: 'AL-Hussein Technical University (HTU)',
  location: 'Amman, Jordan',
  period: 'Feb 2018 – Feb 2023',
  grade: '3.05 GPA',
};

export const certifications = [
  { name: 'JavaScript Algorithms & Data Structures Masterclass', issuer: 'Udemy', date: 'Jan 2025' },
  { name: 'The Web Developer Bootcamp', issuer: 'Udemy', date: 'Nov 2024' },
  { name: 'Full Stack Web Development Pathway', issuer: 'HTUx', date: 'Aug 2024' },
  { name: 'Excel Skills for Business', issuer: 'Coursera', date: 'Jun 2023' },
];
