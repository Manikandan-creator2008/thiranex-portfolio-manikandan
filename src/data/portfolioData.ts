import type {
  CourseItem,
  ExperienceItem,
  InterestArea,
  NavItem,
  ProjectItem,
  SkillItem,
  SocialLink,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Manikandan V',
  greeting: "Hello, I'm",
  role: 'Computer Science Engineering Student / Aspiring Software Developer',
  college: 'Saranathan College of Engineering',
  course: 'II Year B.E. Computer Science and Engineering',
  careerGoal: 'To become a skilled Software Developer.',
  interestsList: [
    'Software Development',
    'Web Development',
    'Artificial Intelligence',
    'Drawing and Arts',
  ],
  heroIntro:
    'I am a Computer Science Engineering student exploring full-stack web development, software engineering fundamentals, and practical Artificial Intelligence concepts.',
  aboutIntro:
    "Hello! I'm Manikandan V, a Computer Science Engineering student with a strong interest in software development, web technologies and Artificial Intelligence. I enjoy learning new technologies, exploring creative ideas and developing practical solutions through projects. I am continuously improving my programming, technical and problem-solving skills while working towards becoming a skilled software developer.",
  email: 'manikandanvenkatesan271@gmail.com',
  photos: {
    hero: '/assets/aistudio/IMG_20260501_212043_112_2861cc49.jpg',
    about: '/assets/aistudio/IMG_20261217_224923_0eae566a.jpg',
  },
  membership: {
    statement:
      "Student Member – The Institution of Engineers (India) (IEI), Students' Chapter, Saranathan College of Engineering.",
    type: "Students' Chapter Membership",
    organization: 'The Institution of Engineers (India)',
    institution: 'Saranathan College of Engineering',
    validity: 'Valid until 2029',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'courses', label: 'Courses' },
  { id: 'experience', label: 'Experience' },
  { id: 'membership', label: 'Membership' },
  { id: 'contact', label: 'Contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/manikandan-v-35a55b438/',
    handle: 'manikandan-v',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/Manikandan-creator2008',
    handle: 'Manikandan-creator2008',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/mani.kxndxn/',
    handle: '@mani.kxndxn',
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'c',
    name: 'C Programming',
    category: 'Core Language',
    note: 'Structured programming fundamentals, memory concepts, and problem solving.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Object-Oriented',
    note: 'Object-oriented programming principles and application logic.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Markup',
    note: 'Semantic document structure and accessible page layouts.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Styling & Layout',
    note: 'Responsive styling, modern Flexbox/Grid layouts, and visual polish.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web Scripting',
    note: 'Interactive client-side behavior, DOM handling, and modern syntax.',
  },
  {
    id: 'dsa',
    name: 'Data Structures (Basic)',
    category: 'Foundations',
    note: 'Arrays, linked structures, stacks, queues, and algorithmic thinking.',
  },
];

export const INTEREST_AREAS: InterestArea[] = [
  {
    id: 'web-development',
    index: '01',
    title: 'Web Development',
    summary: 'Learning to craft responsive, accessible, and clean web interfaces.',
    details:
      'I am actively developing my skills in building modern websites using HTML, CSS, JavaScript, and React—focusing on responsive layouts, readable code, and connecting frontends to Node.js and Express backends.',
    focusTopics: ['Responsive Interfaces', 'React Components', 'REST API Basics'],
  },
  {
    id: 'software-development',
    index: '02',
    title: 'Software Development',
    summary: 'Strengthening programming fundamentals and structured problem solving.',
    details:
      'Through C Programming, Java, and foundational Data Structures, I am building disciplined problem-solving habits and learning how real-world software applications are designed, organized, and maintained.',
    focusTopics: ['Object-Oriented Design', 'Problem Solving', 'Clean Code Habits'],
  },
  {
    id: 'ai-technology',
    index: '03',
    title: 'AI & Technology',
    summary: 'Exploring how Artificial Intelligence solves practical everyday challenges.',
    details:
      'I am fascinated by applied machine learning and generative AI. Through coursework and hackathon concepts like OLYRA OPTIX, I explore how intelligent tools can assist agriculture, education, and productivity.',
    focusTopics: ['Applied ML Concepts', 'Generative AI Learning', 'Smart Solutions'],
  },
];

export const COURSES_LIST: CourseItem[] = [
  {
    id: 'applied-ml-ai',
    title: 'Foundational Course on Applied Machine Learning and AI',
    status: 'Completed',
    summary:
      'Built foundational understanding of core machine learning workflows, data concepts, and practical AI applications.',
  },
  {
    id: 'generative-ai',
    title: 'Introduction to Generative AI',
    status: 'In Progress',
    summary:
      'Currently studying foundational concepts of generative models and how modern AI tools support software development.',
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'thiranex-internship',
    title: 'Full Stack Development Intern',
    organization: 'Thiranex',
    status: 'Ongoing',
    type: 'Internship',
    description:
      'Working on full-stack web development internship tasks, beginning with this personal portfolio built using React, Node.js, Express, MongoDB structure, and Google Sheets integration.',
  },
  {
    id: 'hackathons-symposiums',
    title: 'College-Level Hackathons & Technical Symposiums',
    organization: 'Saranathan College of Engineering & Inter-College Events',
    type: 'Participation',
    description:
      'Actively participating in college-level hackathons and technical symposiums to collaborate on ideas, sharpen problem-solving skills, and gain hands-on exposure to emerging technologies.',
  },
];

export const PROJECT_VISUALS: Record<
  string,
  { src: string; alt: string; caption: string; fit?: 'cover' | 'contain' }
> = {
  'olyra-optix': {
    src: '/assets/aistudio/IMG_20261219_131110_b95e4822.png',
    alt: 'OLYRA OPTIX illustrative concept showing a mobile onion scanner and sample grading screen',
    caption: 'Illustrative concept visual — sample grade and score shown are mock examples, not verified results.',
    fit: 'contain',
  },
  taskflow: {
    src: '/src/assets/images/taskflow_planner_concept_1797665494016.jpg',
    alt: 'Conceptual illustration of a dark-themed student academic planner and progress tracking interface',
    caption: 'Illustrative planned concept visual',
    fit: 'cover',
  },
};

export const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    slug: 'olyra-optix',
    title: 'OLYRA OPTIX',
    subtitle: 'AI-Based Onion Grading System',
    shortDescription:
      'An AI-based concept supporting automated onion quality assessment and classification for agricultural applications.',
    fullDescription:
      'OLYRA OPTIX is an AI-based onion grading project focused on supporting automated onion quality assessment. The concept explores how AI can help analyse onion characteristics and assist in quality classification for agricultural applications.',
    status: 'Hackathon Project',
    categories: ['Smart Agriculture', 'Artificial Intelligence', 'Hackathon Project'],
    order: 1,
    featured: true,
  },
  {
    slug: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Smart Student Academic Planner',
    shortDescription:
      'A planned student productivity platform designed to help students organize academic activities and monitor their progress.',
    fullDescription:
      'TaskFlow is a planned student productivity platform designed to help students organize academic activities and monitor their progress across assignments, labs, exams, projects, and courses.',
    status: 'Planned Project',
    categories: ['Planned Project', 'Academic Productivity', 'Web Application Concept'],
    plannedFeatures: [
      'Individual student accounts',
      'Assignment and task management',
      'Lab record tracking',
      'Internal and semester exam planning',
      'Project and online course tracking',
      'Subject-wise task organization',
      'Deadlines and priority management',
      'Completed, in-progress and not-started task counts',
      'Weekly progress reports',
      'Academic progress analytics and semester roadmap',
    ],
    order: 2,
    featured: true,
  },
];
