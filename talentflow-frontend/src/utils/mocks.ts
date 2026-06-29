import type {
  User,
  Company,
  Job,
  Stage,
  Application,
  Interview,
  Notification,
  AnalyticsData,
  CandidateProfile,
  Assessment,
  Plan,
  TeamMember
} from '../types';

export const mockUsers: User[] = [
  { id: '1', email: 'admin@acme.com', name: 'Mohammad Ishak', role: 'company_admin', company_id: '1', avatar: 'MI', created_at: '2025-01-01' },
  { id: '2', email: 'recruiter@acme.com', name: 'Sara Khan', role: 'recruiter', company_id: '1', avatar: 'SK', created_at: '2025-01-15' },
  { id: '3', email: 'candidate@gmail.com', name: 'Alex Hossain', role: 'candidate', company_id: null, avatar: 'AH', created_at: '2025-02-01' },
];

export const mockCompanies: Company[] = [
  { id: '1', name: 'Acme Corp', slug: 'acme', industry: 'Technology', description: 'Building the future of work.', logo: 'AC', size: '50-200', website: 'https://acme.com', plan: 'pro' },
  { id: '2', name: 'TechFlow Ltd', slug: 'techflow', industry: 'SaaS', description: 'Cloud solutions at scale.', logo: 'TF', size: '10-50', website: 'https://techflow.io', plan: 'free' },
];

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Python Developer',
    slug: 'senior-python-dev',
    company_id: '1',
    department: 'Engineering',
    status: 'published',
    salary_min: 80000,
    salary_max: 120000,
    experience_level: 'senior',
    type: 'full_time',
    remote: true,
    description: "We're looking for a seasoned Python developer to lead our backend team. You'll work on FastAPI services, design PostgreSQL schemas, and mentor junior engineers.",
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    created_at: '2026-06-01',
    applications_count: 14,
  },
  {
    id: '2',
    title: 'React Frontend Engineer',
    slug: 'react-frontend',
    company_id: '1',
    department: 'Engineering',
    status: 'published',
    salary_min: 70000,
    salary_max: 100000,
    experience_level: 'mid',
    type: 'full_time',
    remote: true,
    description: 'Join our frontend squad building beautiful, performant UIs. You love Tailwind, TypeScript, and user-first design.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    created_at: '2026-06-05',
    applications_count: 22,
  },
  {
    id: '3',
    title: 'DevOps Engineer',
    slug: 'devops-engineer',
    company_id: '1',
    department: 'Infrastructure',
    status: 'draft',
    salary_min: 90000,
    salary_max: 130000,
    experience_level: 'senior',
    type: 'full_time',
    remote: false,
    description: 'Own our CI/CD pipelines, Kubernetes clusters, and monitoring stack.',
    skills: ['Kubernetes', 'Docker', 'Terraform', 'AWS'],
    created_at: '2026-06-10',
    applications_count: 0,
  },
  {
    id: '4',
    title: 'Product Designer',
    slug: 'product-designer',
    company_id: '2',
    department: 'Design',
    status: 'published',
    salary_min: 65000,
    salary_max: 95000,
    experience_level: 'mid',
    type: 'full_time',
    remote: true,
    description: 'Shape the visual identity of our SaaS platform from discovery to delivery.',
    skills: ['Figma', 'User Research', 'Prototyping'],
    created_at: '2026-06-12',
    applications_count: 8,
  },
  {
    id: '5',
    title: 'Data Analyst',
    slug: 'data-analyst',
    company_id: '2',
    department: 'Data',
    status: 'published',
    salary_min: 60000,
    salary_max: 85000,
    experience_level: 'junior',
    type: 'full_time',
    remote: true,
    description: 'Turn raw data into decisions. Build dashboards, run SQL queries, and tell the story behind the numbers.',
    skills: ['SQL', 'Python', 'Tableau', 'Excel'],
    created_at: '2026-06-15',
    applications_count: 31,
  },
];

export const mockStages: Stage[] = [
  { id: '1', company_id: '1', name: 'Applied', color: '#6366f1', order: 1 },
  { id: '2', company_id: '1', name: 'Screening', color: '#f59e0b', order: 2 },
  { id: '3', company_id: '1', name: 'Interview', color: '#3b82f6', order: 3 },
  { id: '4', company_id: '1', name: 'Offer', color: '#10b981', order: 4 },
  { id: '5', company_id: '1', name: 'Hired', color: '#22c55e', order: 5 },
  { id: '6', company_id: '1', name: 'Rejected', color: '#ef4444', order: 6 },
];

export const mockApplications: Application[] = [
  { id: '1', job_id: '1', candidate_id: '3', stage_id: '3', status: 'active', applied_at: '2026-06-10', candidate: { name: 'Alex Hossain', email: 'alex@gmail.com', avatar: 'AH' }, score: 82 },
  { id: '2', job_id: '1', candidate_id: '4', stage_id: '2', status: 'active', applied_at: '2026-06-11', candidate: { name: 'Priya Patel', email: 'priya@email.com', avatar: 'PP' }, score: 74 },
  { id: '3', job_id: '1', candidate_id: '5', stage_id: '1', status: 'active', applied_at: '2026-06-12', candidate: { name: 'Jake Wilson', email: 'jake@email.com', avatar: 'JW' }, score: 66 },
  { id: '4', job_id: '2', candidate_id: '3', stage_id: '4', status: 'active', applied_at: '2026-06-08', candidate: { name: 'Alex Hossain', email: 'alex@gmail.com', avatar: 'AH' }, score: 91 },
  { id: '5', job_id: '2', candidate_id: '6', stage_id: '5', status: 'active', applied_at: '2026-06-03', candidate: { name: 'Fatima Malik', email: 'fatima@email.com', avatar: 'FM' }, score: 88 },
  { id: '6', job_id: '2', candidate_id: '7', stage_id: '6', status: 'rejected', applied_at: '2026-06-05', candidate: { name: 'Chris Lee', email: 'chris@email.com', avatar: 'CL' }, score: 41 },
];

export const mockInterviews: Interview[] = [
  { id: '1', application_id: '1', scheduled_at: '2026-07-01T10:00:00', interviewer: 'Sara Khan', type: 'Technical', link: 'https://meet.google.com/abc-def', status: 'scheduled' },
  { id: '2', application_id: '4', scheduled_at: '2026-06-28T14:00:00', interviewer: 'Mohammad Ishak', type: 'Cultural Fit', link: 'https://zoom.us/j/123456', status: 'scheduled' },
];

export const mockNotifications: Notification[] = [
  { id: '1', user_id: '1', message: 'Alex Hossain moved to Interview stage for Senior Python Developer', read: false, created_at: '2026-06-20T09:00:00', type: 'stage_change' },
  { id: '2', user_id: '1', message: 'New application received for React Frontend Engineer', read: false, created_at: '2026-06-21T11:30:00', type: 'new_application' },
  { id: '3', user_id: '1', message: 'Interview scheduled: Alex Hossain on Jul 1 at 10:00 AM', read: true, created_at: '2026-06-22T08:00:00', type: 'interview' },
  { id: '4', user_id: '3', message: 'Your application for Senior Python Developer is now in Interview stage', read: false, created_at: '2026-06-20T09:00:00', type: 'stage_change' },
];

export const mockAnalytics: AnalyticsData = {
  funnel: [
    { stage: 'Applied', count: 67, color: '#6366f1' },
    { stage: 'Screening', count: 42, color: '#f59e0b' },
    { stage: 'Interview', count: 28, color: '#3b82f6' },
    { stage: 'Offer', count: 11, color: '#10b981' },
    { stage: 'Hired', count: 6, color: '#22c55e' },
  ],
  over_time: [
    { month: 'Jan', apps: 12 },
    { month: 'Feb', apps: 19 },
    { month: 'Mar', apps: 28 },
    { month: 'Apr', apps: 35 },
    { month: 'May', apps: 42 },
    { month: 'Jun', apps: 67 },
  ],
  time_to_hire: 18,
  offer_acceptance: 72,
  active_jobs: 3,
  total_candidates: 67,
};

export const mockCandidateProfile: CandidateProfile = {
  id: '3',
  name: 'Alex Hossain',
  email: 'alex@gmail.com',
  phone: '+880-17-XXXXXXXX',
  headline: 'Full-Stack Developer | Python & React',
  location: 'Dhaka, Bangladesh',
  bio: 'Passionate developer with 3+ years building scalable web apps. Love clean code and collaborative teams.',
  status: 'actively_looking',
  desired_salary_min: 70000,
  desired_salary_max: 100000,
  educations: [{ id: '1', institution: 'Manarat International University', degree: 'B.Sc.', field: 'Computer Science & Engineering', start_year: 2019, end_year: 2023, gpa: '3.59' }],
  experiences: [{ id: '1', company: 'NextTech Code', title: 'Virtual Admin & Developer', start: 'Jan 2025', end: 'Present', description: 'Remote full-stack development and administrative management for global clients.' }],
  skills: ['Python', 'FastAPI', 'Django', 'React.js', 'PostgreSQL', 'Docker', 'REST APIs'],
  languages: [{ id: '1', language: 'English', proficiency: 'Fluent' }, { id: '2', language: 'Bengali', proficiency: 'Native' }],
  certifications: [{ id: '1', name: 'Django REST Framework Advanced', issuer: 'Udemy', year: 2024 }],
  resume_score: 84,
};

export const mockAssessments: Assessment[] = [
  { id: '1', job_id: '1', title: 'Python Skills Test', type: 'MCQ', time_limit: 30, passing_score: 70, questions_count: 10 },
];

export const mockPlans: Plan[] = [
  { id: '1', name: 'Free', price: 0, max_active_jobs: 2, max_team_members: 3, features: ['2 active jobs', '3 team members', 'Basic analytics'] },
  { id: '2', name: 'Pro', price: 49, max_active_jobs: 20, max_team_members: 15, features: ['20 active jobs', '15 team members', 'Advanced analytics', 'AI matching', 'Assessment tools'] },
  { id: '3', name: 'Enterprise', price: 199, max_active_jobs: 999, max_team_members: 999, features: ['Unlimited jobs', 'Unlimited team', 'Custom pipeline', 'Dedicated support', 'Audit logs'] },
];

export const mockTeamMembers: TeamMember[] = [
  { id: '1', name: 'Mohammad Ishak', email: 'admin@acme.com', role: 'Owner', avatar: 'MI', joined: 'Jan 2025' },
  { id: '2', name: 'Sara Khan', email: 'recruiter@acme.com', role: 'Recruiter', avatar: 'SK', joined: 'Feb 2025' },
];
