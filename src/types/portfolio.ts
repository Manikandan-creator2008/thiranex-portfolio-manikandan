export type NavSectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'services'
  | 'projects'
  | 'courses'
  | 'experience'
  | 'membership'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  note: string;
}

export interface InterestArea {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string;
  focusTopics: string[];
}

export type ProjectStatus = 'Hackathon Project' | 'Planned Project' | 'Completed';

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  status: ProjectStatus;
  categories: string[];
  plannedFeatures?: string[];
  order: number;
  featured: boolean;
}

export interface CourseItem {
  id: string;
  title: string;
  status: 'Completed' | 'In Progress';
  summary: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  status?: 'Ongoing';
  description: string;
  type: 'Internship' | 'Participation';
}

export interface SocialLink {
  id: 'linkedin' | 'github' | 'instagram';
  label: string;
  url: string;
  handle: string;
}

export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ApiProjectsResponse {
  ok: boolean;
  source: 'mongodb' | 'local';
  projects: ProjectItem[];
}

export interface ApiContactResponse {
  ok: boolean;
  message?: string;
  error?: string;
  submittedAt?: string;
}

export interface ApiResumeStatusResponse {
  ok: boolean;
  available: boolean;
}
