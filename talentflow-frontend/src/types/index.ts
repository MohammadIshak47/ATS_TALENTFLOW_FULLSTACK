// User and Auth Types
export type UserRole = 'candidate' | 'recruiter' | 'hiring_manager' | 'company_admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  company_id: string | null;
  avatar?: string;
  created_at: string;
}

// Company Types
export interface Company {
  id: string;
  name: string;
  slug: string;
  industry: string;
  description: string;
  logo?: string;
  size: string;
  website: string;
  plan: 'free' | 'pro' | 'enterprise';
}

// Job Types
export type JobStatus = 'draft' | 'published' | 'paused' | 'closed';
export type ExperienceLevel = 'junior' | 'mid' | 'senior' | 'lead';
export type JobType = 'full_time' | 'part_time' | 'contract' | 'internship';

export interface Job {
  id: string;
  title: string;
  slug: string;
  company_id: string;
  department: string;
  status: JobStatus;
  salary_min: number;
  salary_max: number;
  experience_level: ExperienceLevel;
  type: JobType;
  remote: boolean;
  description: string;
  skills: string[];
  created_at: string;
  applications_count: number;
}

// Application & Pipeline Types
export type ApplicationStatus = 'active' | 'hired' | 'rejected' | 'withdrawn';

export interface Stage {
  id: string;
  company_id: string;
  name: string;
  color: string;
  order: number;
}

export interface Application {
  id: string;
  job_id: string;
  candidate_id: string;
  stage_id: string;
  status: ApplicationStatus;
  applied_at: string;
  score: number;
  candidate: CandidateBasic;
}

export interface CandidateBasic {
  name: string;
  email: string;
  avatar?: string;
}

// Interview Types
export type InterviewStatus = 'scheduled' | 'completed' | 'cancelled' | 'no_show';

export interface Interview {
  id: string;
  application_id: string;
  scheduled_at: string;
  interviewer: string;
  type: string;
  link: string;
  status: InterviewStatus;
}

// Notification Types
export type NotificationType = 'stage_change' | 'new_application' | 'interview' | 'alert';

export interface Notification {
  id: string;
  user_id: string;
  message: string;
  read: boolean;
  created_at: string;
  type: NotificationType;
}

// Analytics Types
export interface FunnelStage {
  stage: string;
  count: number;
  color: string;
}

export interface MonthlyData {
  month: string;
  apps: number;
}

export interface AnalyticsData {
  funnel: FunnelStage[];
  over_time: MonthlyData[];
  time_to_hire: number;
  offer_acceptance: number;
  active_jobs: number;
  total_candidates: number;
}

// Candidate Profile Types
export type CandidateStatus = 'actively_looking' | 'open' | 'not_looking';

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  start_year: number;
  end_year: number;
  gpa?: string;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  start: string;
  end: string;
  description: string;
}

export interface Language {
  id: string;
  language: string;
  proficiency: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: number;
}

export interface CandidateProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  headline?: string;
  location?: string;
  bio?: string;
  status: CandidateStatus;
  desired_salary_min?: number;
  desired_salary_max?: number;
  educations: Education[];
  experiences: Experience[];
  skills: string[];
  languages: Language[];
  certifications: Certification[];
  resume_score: number;
}

// Job Alert Types
export type AlertFrequency = 'daily' | 'weekly';

export interface JobAlert {
  id: string;
  keywords: string;
  location: string;
  frequency: AlertFrequency;
}

// Assessment Types
export type AssessmentType = 'MCQ' | 'coding' | 'free_text';

export interface Assessment {
  id: string;
  job_id: string;
  title: string;
  type: AssessmentType;
  time_limit: number;
  passing_score: number;
  questions_count: number;
}

// Pricing Plan Types
export interface Plan {
  id: string;
  name: string;
  price: number;
  max_active_jobs: number;
  max_team_members: number;
  features: string[];
}

// Team Member Types
export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  joined: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

// Filter Types
export interface JobFilters {
  search?: string;
  remote?: boolean;
  level?: ExperienceLevel;
  status?: JobStatus;
}

export interface CandidateFilters {
  search?: string;
  status?: CandidateStatus;
  skills?: string[];
}
