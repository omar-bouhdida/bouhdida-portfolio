import {
  BrainCircuit,
  BriefcaseBusiness,
  FolderKanban,
  GraduationCap,
  Mail,
  Target,
  Terminal,
  UserRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type AppId =
  | 'identity'
  | 'education'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'career'
  | 'terminal'
  | 'contact'

export type AppManifest = {
  id: AppId
  title: string
  description: string
  icon: LucideIcon
  accent: 'cyan' | 'green' | 'amber'
}

export const appRegistry: AppManifest[] = [
  {
    id: 'identity',
    title: 'IDENTITY.exe',
    description: 'Cybersecurity and cloud profile',
    icon: UserRound,
    accent: 'cyan',
  },
  {
    id: 'education',
    title: 'EDUCATION.exe',
    description: 'Academic timeline',
    icon: GraduationCap,
    accent: 'amber',
  },
  {
    id: 'experience',
    title: 'EXPERIENCE.exe',
    description: 'Professional experience',
    icon: BriefcaseBusiness,
    accent: 'cyan',
  },
  {
    id: 'projects',
    title: 'PROJECTS.exe',
    description: 'Cybersecurity and cloud projects',
    icon: FolderKanban,
    accent: 'green',
  },
  {
    id: 'skills',
    title: 'SKILLS.exe',
    description: 'Security and cloud',
    icon: BrainCircuit,
    accent: 'cyan',
  },
  {
    id: 'career',
    title: 'CAREER.exe',
    description: 'Cybersecurity and cloud PFE',
    icon: Target,
    accent: 'amber',
  },
  {
    id: 'terminal',
    title: 'TERMINAL.exe',
    description: 'Simulated shell',
    icon: Terminal,
    accent: 'green',
  },
  {
    id: 'contact',
    title: 'CONTACT.exe',
    description: 'Approved channels',
    icon: Mail,
    accent: 'cyan',
  },
]
