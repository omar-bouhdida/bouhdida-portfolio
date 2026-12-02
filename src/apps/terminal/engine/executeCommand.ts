import { career } from '../../../content/career'
import { contact } from '../../../content/contact'
import { education } from '../../../content/education'
import { experience } from '../../../content/experience'
import { profile } from '../../../content/profile'
import { projects } from '../../../content/projects'
import { skillCategories } from '../../../content/skills'
import { isSafeExternalUrl } from '../../../lib/safeUrl'

export type CommandResult = {
  output: string[]
  clear?: boolean
  asciiLogo?: string[]
}

export const commandSpecs = [
  { name: 'help', description: 'Show this command reference' },
  { name: 'whoami', description: 'Display the published profile' },
  { name: 'about', description: 'Summarize the professional profile' },
  { name: 'projects', description: 'List projects; add --all for details' },
  { name: 'education', description: 'View education information' },
  { name: 'skills', description: 'View technical skills by category' },
  { name: 'experience', description: 'View verified professional experience' },
  { name: 'career', description: 'View cybersecurity and cloud internship goals' },
  { name: 'contact', description: 'View approved contact channels' },
  { name: 'neofetch', description: 'Show this simulated workstation' },
  { name: 'clear', description: 'Clear the visible terminal output' },
] as const

export type CommandName = (typeof commandSpecs)[number]['name']

const helpOutput = [
  'Available commands:',
  ...commandSpecs.map(({ name, description }) => `  ${name.padEnd(16)} ${description}`),
  '  projects --all  Show full project records',
]

const bouhdidaLogo = String.raw` ____   ___  _   _ _   _ _   _ ___ ____    _
| __ ) / _ \| | | | | | | | | |  _ \  / \
|  _ \| | | | |_| | |_| | | | | | | |/ _ \
| |_) | |_| |  _  |  _  | |_| | |_| / ___ \
|____/ \___/|_| |_|_| |_|\___/|____/_/   \_\
                 B O U H D I D A`.split('\n')

export function getCommandSuggestions(input: string): CommandName[] {
  const prefix = input.trim().toLowerCase()
  if (!prefix || /\s/.test(prefix)) return []

  return commandSpecs
    .filter(({ name }) => name.startsWith(prefix) && name !== prefix)
    .map(({ name }) => name)
}

const emptyContent = (section: string) => [
  `${section}: no verified records are available.`,
]

function projectOutput(includeDetails: boolean): string[] {
  if (projects.length === 0) return emptyContent('Projects')

  if (!includeDetails) {
    return [
      `Projects: ${projects.length} records`,
      ...projects.map((project) => `  ${project.title} — ${project.status}`),
      "Use 'projects --all' to see descriptions and details.",
    ]
  }

  return projects.flatMap((project) => [
    project.title,
    ...(project.category ? [`  Category: ${project.category}`] : []),
    `  Description: ${project.summary}`,
    `  Status: ${project.status}`,
    ...(project.roadmap ? [`  Roadmap: ${project.roadmap}`] : []),
    ...(project.technologies?.length
      ? [
          '  Technologies:',
          ...project.technologies.map((technology) => `    ${technology}`),
        ]
      : []),
    ...(project.scope
      ? [`  ${project.scope.label}:`, ...project.scope.items.map((item) => `    ${item}`)]
      : []),
    ...(project.implementationDetails?.length
      ? [
          '  Implementation details:',
          ...project.implementationDetails.map((detail) => `    ${detail}`),
        ]
      : []),
    ...(project.technologyDirection
      ? [
          `  ${project.technologyDirection.label}:`,
          ...project.technologyDirection.items.map((item) => `    ${item}`),
        ]
      : []),
    ...(project.links?.length
      ? [
          '  Links:',
          ...project.links.map(({ label, href }) =>
            isSafeExternalUrl(href)
              ? `    ${label}: ${href}`
              : `    ${label}: omitted because its URL is not approved`,
          ),
        ]
      : []),
  ])
}

function educationOutput(): string[] {
  if (education.length === 0) return emptyContent('Education')

  return education.flatMap((entry) => [
    entry.institution,
    ...(entry.qualification ? [`  Qualification: ${entry.qualification}`] : []),
    `  Status: ${entry.status}`,
    ...(entry.period ? [`  Period: ${entry.period}`] : []),
    ...(entry.academicLevel ? [`  Academic level: ${entry.academicLevel}`] : []),
    ...(entry.specialization ? [`  Specialization: ${entry.specialization}`] : []),
    ...(entry.expectedGraduation
      ? [`  Expected graduation: ${entry.expectedGraduation}`]
      : []),
  ])
}

function skillsOutput(): string[] {
  const categories = skillCategories.flatMap((category) => {
    if (category.skills.length === 0) return []
    return [
      `${category.label}:`,
      ...category.skills.map(({ name, note }) => `  ${name}${note ? ` — ${note}` : ''}`),
    ]
  })

  return categories.length > 0 ? categories : emptyContent('Skills')
}

function experienceOutput(): string[] {
  if (experience.length === 0) {
    return ['No verified professional experience details are available.']
  }

  return experience.flatMap((entry) => [
    entry.title,
    `  Organization: ${entry.organization}`,
    `  Role: ${entry.role}`,
    ...(entry.period ? [`  Period: ${entry.period}`] : []),
    `  Details: ${entry.description}`,
  ])
}

function careerOutput(): string[] {
  return [
    'Career objective (not employment experience):',
    `  Target: ${career.target}`,
    `  Duration: ${career.duration}`,
    `  Preferred start: ${career.preferredStart}`,
    `  Professional focus: ${profile.interests.join(', ')}`,
  ]
}

function contactOutput(): string[] {
  if (!contact) return emptyContent('Contact')

  const lines: string[] = []
  if (contact.email) lines.push(`Email: ${contact.email}`)
  if (contact.phone) {
    lines.push(
      isSafeExternalUrl(contact.phone.href)
        ? `Phone: ${contact.phone.label}`
        : 'Phone: omitted because its URL is not approved',
    )
  }

  for (const link of [contact.linkedin, contact.github]) {
    if (!link) continue
    lines.push(
      isSafeExternalUrl(link.href)
        ? `${link.label}: ${link.href}`
        : `${link.label}: omitted because its URL is not approved`,
    )
  }

  return lines.length > 0 ? lines : emptyContent('Contact')
}

export function executeCommand(input: string): CommandResult {
  const command = input.trim().toLowerCase()

  switch (command) {
    case '':
      return { output: [] }
    case 'help':
      return { output: helpOutput }
    case 'whoami':
      return { output: [profile.name, profile.headline] }
    case 'about':
      return {
        output: [
          profile.positioning,
          `Professional interests: ${profile.interests.join(', ')}`,
        ],
      }
    case 'projects':
      return { output: projectOutput(false) }
    case 'projects --all':
      return { output: projectOutput(true) }
    case 'education':
      return { output: educationOutput() }
    case 'skills':
      return { output: skillsOutput() }
    case 'experience':
      return { output: experienceOutput() }
    case 'career':
      return { output: careerOutput() }
    case 'contact':
      return { output: contactOutput() }
    case 'neofetch':
      return {
        asciiLogo: bouhdidaLogo,
        output: [
          'OS: BOUHDIDA / local portfolio simulation',
          'Host: Static single-page application',
          `User: ${profile.name}`,
          `Role: ${profile.headline}`,
          `Focus: ${profile.academicDirection}`,
          'Shell: Allowlisted portfolio commands',
          'Network: No remote connection',
        ],
      }
    case 'clear':
      return { output: [], clear: true }
    default:
      return {
        output: [
          `command not found: ${input.trim()}`,
          "Type 'help' to list available commands.",
        ],
      }
  }
}
