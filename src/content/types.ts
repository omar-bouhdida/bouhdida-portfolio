export type ExternalLink = {
  label: string
  href: string
}

export type Profile = {
  name: string
  brand: string
  headline: string
  academicDirection: string
  positioning: string
  interests: string[]
}

export type ProjectStatus =
  'completed' | 'implemented' | 'in-progress' | 'planned' | 'concept'

export type Project = {
  id: string
  title: string
  summary: string
  category?: string
  technologies?: string[]
  implementationDetails?: string[]
  roadmap?: string
  scope?: {
    label: string
    items: string[]
  }
  technologyDirection?: {
    label: string
    items: string[]
  }
  links?: ExternalLink[]
  status: ProjectStatus
}

export type EducationEntry = {
  id: string
  institution: string
  qualification?: string
  status: 'completed' | 'in-progress'
  period?: string
  academicLevel?: string
  specialization?: string
  expectedGraduation?: string
  program?: string
  notes?: string[]
}

export type ExperienceEntry = {
  id: string
  title: string
  organization: string
  role: string
  description: string
  period?: string
}

export type CareerProfile = {
  target: string
  duration: string
  preferredStart: string
}

export type SkillCategory = {
  id: string
  label: string
  skills: { name: string; note?: string }[]
}

export type ContactInfo = {
  email?: string
  phone?: ExternalLink
  linkedin?: ExternalLink
  github?: ExternalLink
}
