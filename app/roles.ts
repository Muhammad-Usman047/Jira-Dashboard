export const ROLES = [
  // Frontend
  'Intern Frontend Developer',
  'Junior Frontend Developer',
  'Frontend Developer',
  'Senior Frontend Developer',
  'Lead Frontend Developer',

  // Backend
  'Intern Backend Developer',
  'Junior Backend Developer',
  'Backend Developer',
  'Senior Backend Developer',
  'Lead Backend Developer',

  // Fullstack
  'Junior Fullstack Developer',
  'Fullstack Developer',
  'Senior Fullstack Developer',

  // Mobile
  'Mobile Developer (iOS)',
  'Mobile Developer (Android)',
  'Senior Mobile Developer',

  // Other Engineering
  'DevOps Engineer',
  'Senior DevOps Engineer',
  'QA Engineer',
  'Senior QA Engineer',

  // Design & Management
  'UI/UX Designer',
  'Senior UI/UX Designer',
  'Project Manager',
  'Engineering Manager',
  'CTO',
] as const

export type Role = (typeof ROLES)[number]