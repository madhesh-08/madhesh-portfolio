/**
 * Centralized portfolio data for Madhesh B.
 * Update this file to add new projects, skills, certifications, or experiences.
 */

export const PROFILE = {
  name: 'Madhesh B',
  initials: 'MB',
  location: 'Chennai, India',
  role: 'Computer Science Engineering (AI & ML) Undergraduate',
  tagline: 'Aspiring AI/ML Engineer & Software Developer',
  headline:
    'Building strong foundations in Artificial Intelligence, Machine Learning, and clean software engineering.',
  summary:
    'Computer Science undergraduate with foundations in Python, C++, and core programming concepts, seeking opportunities to apply academic knowledge and internship experience to real-world AI/ML and software development roles.',
  degree: 'BE Computer Science Engineering (AI & ML)',
  institution: 'DMI College of Engineering, Chennai',
  graduationSpan: '2023 – 2027',
  email: 'madheshaiml@dmice.ac.in',
  phoneDisplay: '+91 93612 51912',
  phoneHref: 'tel:+919361251912',
  linkedin: 'https://www.linkedin.com/in/madhesh-b-7021b83b2',
  resumeUrl: '/Madhesh-B-Resume.pdf',
  resumeFileName: 'Madhesh-B-Resume.pdf',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'timeline', label: 'Experience' },
  { id: 'internship-experience', label: 'Internships' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages-markup',
    title: 'Programming & Web Basics',
    subtitle: 'Core languages used for problem solving and structured markup.',
    accent: 'sky',
    items: [
      {
        name: 'Python',
        detail: 'Scripting, data handling, and AI/ML foundations',
      },
      {
        name: 'C++',
        detail: 'Object-oriented programming and algorithmic logic',
      },
      {
        name: 'HTML',
        detail: 'Semantic document structure for web interfaces',
      },
    ],
  },
  {
    id: 'cs-ml-foundations',
    title: 'CS & AI/ML Foundations',
    subtitle: 'Core academic concepts driving analytical thinking and model understanding.',
    accent: 'violet',
    items: [
      {
        name: 'Data Structures',
        detail: 'Organizing and manipulating data efficiently',
      },
      {
        name: 'Object-Oriented Programming',
        detail: 'Modular design with classes, encapsulation, and abstraction',
      },
      {
        name: 'Problem Solving',
        detail: 'Breaking down technical challenges step by step',
      },
      {
        name: 'Basics of Machine Learning',
        detail: 'Fundamental ML workflows, data handling, and model basics',
      },
    ],
  },
  {
    id: 'tools-workflow',
    title: 'Tools & Developer Environment',
    subtitle: 'Daily utilities for coding, experimentation, and version control.',
    accent: 'blue',
    items: [
      {
        name: 'VS Code',
        detail: 'Primary code editor for Python, C++, and web projects',
      },
      {
        name: 'Jupyter Notebook',
        detail: 'Interactive experimentation for Python and ML workflows',
      },
      {
        name: 'Git Basics',
        detail: 'Source tracking, commits, and collaborative workflows',
      },
    ],
  },
];

export const SOFT_SKILLS = [
  'Adaptability',
  'Flexibility',
  'Work Ethic',
  'Team Collaboration',
];

export const SPOKEN_LANGUAGES = [
  {
    language: 'Thamizh',
    proficiency: 'Native',
  },
  {
    language: 'English',
    proficiency: 'Speaking, Reading & Writing',
  },
];

export const TIMELINE_ITEMS = [
  {
    id: 'dmi-education',
    type: 'education',
    badge: 'Education',
    period: '2023–2027',
    title: 'BE Computer Science Engineering (Artificial Intelligence & Machine Learning)',
    organization: 'DMI College of Engineering',
    location: 'Chennai, India',
    description:
      'Pursuing undergraduate studies specializing in Artificial Intelligence and Machine Learning, developing foundations in programming, data structures and machine learning.',
    accent: 'sky',
    highlights: [],
  },
  {
    id: 'staxtech-internship',
    type: 'ai-ml',
    badge: 'AI / ML Internship',
    period: '1 Month',
    title: 'AI / ML Intern',
    organization: 'STAXTECH',
    location: 'Internship',
    description:
      'Completed a one-month AI/ML internship with practical exposure to real-world projects. Worked with end-to-end AI/ML workflows, data handling and model fundamentals. Collaborated with the team and strengthened problem-solving skills.',
    accent: 'violet',
    highlights: [],
  },
  {
    id: 'codealpha-internship',
    type: 'cybersecurity',
    badge: 'Cybersecurity Internship',
    period: 'June–July',
    duration: '1 Month',
    title: 'Cybersecurity Intern',
    organization: 'CodeAlpha',
    location: 'Internship',
    description:
      'Completed a one-month Cyber Security internship at CodeAlpha focused on practical network traffic inspection, packet-level protocol analysis, and user-centered phishing awareness and social-engineering defense.',
    accent: 'cyan',
    highlights: [
      'Network Traffic Inspection',
      'Packet-Level Protocol Analysis',
      'Phishing Awareness & Social Engineering Defense',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ey-microsoft-ai',
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    focus: 'Artificial Intelligence Foundations & Career Readiness',
    accent: 'sky',
  },
  {
    id: 'aws-cloud-quest',
    title: 'AWS Cloud Quest: Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    focus: 'Cloud Computing Concepts & Practical Cloud Architecture',
    accent: 'violet',
  },
  {
    id: 'edunet-aicte-fullstack',
    title: 'Full Stack Web Development with AI Tools',
    issuer: 'Edunet Foundation & AICTE',
    focus: 'Modern Web Development Augmented with AI Tooling',
    accent: 'blue',
  },
];

export const WORKSHOPS = [
  {
    id: 'global-ai-festival',
    title: 'Global AI Festival and Future',
    venue: 'DMI College of Engineering',
    location: 'Chennai, India',
    category: 'AI & Emerging Tech Event',
    description:
      'Participated in sessions exploring artificial intelligence trends, real-world applications, and future directions in AI engineering.',
  },
  {
    id: 'cit-events',
    title: 'Technical Events & Sessions',
    venue: 'Chennai Institute of Technology',
    location: 'Chennai, India',
    category: 'Inter-College Technical Participation',
    description:
      'Engaged in inter-collegiate technical events and collaborative learning sessions alongside engineering peers.',
  },
  {
    id: 'saveetha-events',
    title: 'Technical Events & Workshops',
    venue: 'Saveetha Engineering College',
    location: 'Chennai, India',
    category: 'Inter-College Technical Participation',
    description:
      'Participated in engineering events and workshops focused on practical computing skills and peer knowledge exchange.',
  },
];

/**
 * PROJECTS DATA
 * -----------------------------------------------------------------------------
 * Currently configured with clearly marked placeholder entries (isPlaceholder: true)
 * so no unverified projects, descriptions, metrics, or GitHub links are fabricated.
 *
 * HOW TO ADD A REAL PROJECT LATER:
 * 1. Replace a placeholder object below (or add a new object to this array).
 * 2. Set `isPlaceholder: false`.
 * 3. Fill in `title`, `category`, `summary`, `techStack` (array of strings),
 *    `githubUrl` (optional), and `liveUrl` (optional).
 */
export const PROJECTS = [
  {
    id: 'project-slot-1',
    isPlaceholder: true,
    slotLabel: 'Placeholder Slot 01',
    title: 'Upcoming AI / ML Project',
    category: 'Machine Learning / Python',
    summary:
      'This slot is reserved for an upcoming AI/ML or data-handling project. Add a verified problem statement, dataset/model approach, and repository link when ready.',
    techStack: ['Python', 'Jupyter Notebook', 'ML Basics'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'project-slot-2',
    isPlaceholder: true,
    slotLabel: 'Placeholder Slot 02',
    title: 'Upcoming Software Engineering Project',
    category: 'C++ / Data Structures / Web',
    summary:
      'This slot is reserved for a core computer science or full-stack web application built using OOP, Data Structures, or AI-assisted tooling.',
    techStack: ['C++', 'HTML', 'VS Code'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'project-slot-3',
    isPlaceholder: true,
    slotLabel: 'Placeholder Slot 03',
    title: 'Future Applied AI Project',
    category: 'Applied AI & Cloud',
    summary:
      'Ready to showcase future academic, hackathon, or internship builds. Configured in src/data/portfolioData.js for quick updates without modifying layout code.',
    techStack: ['Python', 'Git', 'Cloud Basics'],
    githubUrl: null,
    liveUrl: null,
  },
];

/**
 * INTERNSHIP EXPERIENCE (CodeAlpha Cyber Security Internship)
 * -----------------------------------------------------------------------------
 * Add your exact GitHub repository URLs to `githubUrl` below when ready.
 */
export const INTERNSHIP_EXPERIENCE = {
  organization: 'CodeAlpha',
  role: 'Cyber Security Intern',
  duration: '20 June 2026 – 20 July 2026',
  description:
    'Completed a one-month Cyber Security internship at CodeAlpha focused on practical network traffic inspection, packet-level protocol analysis, and user-centered phishing awareness and social-engineering defense.',
  projects: [
    {
      id: 'codealpha-network-sniffer',
      badge: 'Project 01',
      title: 'Basic Network Sniffer Using Python and Scapy',
      description:
        'Developed a Python-based network packet sniffer leveraging Scapy to capture live traffic, parse protocol layers, and inspect source and destination IP addresses, ports, and packet payloads.',
      technologies: ['Python', 'Scapy', 'Packet Analysis', 'TCP/IP'],
      accent: 'sky',
      // Replace null with your repository URL, e.g. 'https://github.com/username/network-sniffer'
      githubUrl: null,
    },
    {
      id: 'codealpha-phishing-awareness',
      badge: 'Project 02',
      title: 'Phishing Awareness Training',
      description:
        'Created structured phishing awareness training modules illustrating common social-engineering tactics, deceptive email and URL indicators, and practical verification habits to reduce human-factor security risks.',
      technologies: [
        'Cybersecurity',
        'Phishing Defense',
        'Social Engineering',
        'Security Awareness',
      ],
      accent: 'violet',
      // Replace null with your repository URL, e.g. 'https://github.com/username/phishing-awareness-training'
      githubUrl: null,
    },
  ],
};

export const STAXTECH_INTERNSHIP = {
  organization: 'StaxTech',
  role: 'Intern',
  duration: 'One Month',
  experienceHighlight:
    'Gained practical exposure and hands-on experience through real-world project activities.',
  description:
    'Completed a one-month internship at StaxTech, gaining practical industry exposure and improving my technical knowledge, problem-solving abilities, and professional skills through hands-on project experience.',
  learningOutcomes: [
    'Gained practical experience in a professional working environment.',
    'Improved technical and problem-solving skills.',
    'Developed an understanding of real-world project workflows.',
    'Enhanced teamwork, adaptability, and communication skills.',
  ],
};
