import type { ProjectRecord } from '../models/Project.ts';

export const SEED_PROJECTS: ProjectRecord[] = [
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
