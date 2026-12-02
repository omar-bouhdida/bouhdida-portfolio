import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { AppId } from '../registry/appRegistry'
import { appRegistry } from '../registry/appRegistry'
import { Desktop } from './Desktop'

describe('BOUHDIDA workstation shell', () => {
  it('registers exactly the eight requested applications', () => {
    const appIds: AppId[] = [
      'identity',
      'education',
      'experience',
      'projects',
      'skills',
      'career',
      'terminal',
      'contact',
    ]

    expect(appRegistry.map(({ id }) => id)).toEqual(appIds)
    render(<Desktop renderTerminal={() => <div>Terminal session</div>} />)

    expect(screen.getByText('Terminal session')).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', { name: 'System access nodes' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Available modules' })).toBeInTheDocument()
    expect(screen.getByText('08', { selector: '.launcher-count' })).toBeInTheDocument()
    for (const app of appRegistry) {
      expect(
        screen.getByRole('button', { name: `Open ${app.title}` }),
      ).toBeInTheDocument()
    }
    expect(
      screen.queryByRole('button', { name: /LABS\.exe|CERTIFICATIONS\.exe|ARCADE\.exe/ }),
    ).not.toBeInTheDocument()
  })

  it('opens a preview and closes it with an accessible control', async () => {
    const user = userEvent.setup()
    render(<Desktop renderTerminal={() => null} />)

    await user.click(screen.getByRole('button', { name: 'Open PROJECTS.exe' }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(
      within(dialog).getByRole('heading', { name: 'PROJECTS.exe', level: 2 }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close PROJECTS.exe' })).toHaveFocus()

    await user.click(screen.getByRole('button', { name: 'Close PROJECTS.exe' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows the eight application previews without removed or unverified content', async () => {
    const user = userEvent.setup()
    render(<Desktop renderTerminal={() => null} />)

    const previews = [
      { app: 'IDENTITY.exe', content: 'Omar BOUHDIDA' },
      { app: 'EDUCATION.exe', content: 'SESAME University' },
      {
        app: 'EXPERIENCE.exe',
        content: 'No verified professional experience details are available.',
      },
      { app: 'PROJECTS.exe', content: 'OWASP ZAP Web Application Security Assessment' },
      { app: 'SKILLS.exe', content: 'Security Operations and Big Data' },
      { app: 'CAREER.exe', content: 'Final-year engineering internship (PFE)' },
      { app: 'TERMINAL.exe', content: 'Fixed allowlist' },
      { app: 'CONTACT.exe', content: '+216 26 762 951' },
    ]

    for (const { app, content } of previews) {
      await user.click(screen.getByRole('button', { name: `Open ${app}` }))
      const dialog = screen.getByRole('dialog')
      expect(within(dialog).getByText(content)).toBeInTheDocument()
      await user.click(screen.getByRole('button', { name: `Close ${app}` }))
    }

    expect(document.body).not.toHaveTextContent(
      /AI Agents|Applied LLM|AI-assisted|Location preferences|Délégué|Challenge Projets|EUKLYDIA|Hedera Certified|Flask-ToDo-App/,
    )
  })

  it('renders the academic timeline and skills without treating a test target as a skill', async () => {
    const user = userEvent.setup()
    render(<Desktop renderTerminal={() => null} />)

    await user.click(screen.getByRole('button', { name: 'Open EDUCATION.exe' }))
    const educationDialog = screen.getByRole('dialog')
    expect(within(educationDialog).getByText('SESAME University')).toBeInTheDocument()
    expect(within(educationDialog).getByText('IN PROGRESS')).toBeInTheDocument()
    expect(within(educationDialog).getByText('Université SESAME')).toBeInTheDocument()
    expect(within(educationDialog).getByText('COMPLETED')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Close EDUCATION.exe' }))

    await user.click(screen.getByRole('button', { name: 'Open SKILLS.exe' }))
    const skillsDialog = screen.getByRole('dialog')
    expect(within(skillsDialog).getByText('Cybersecurity')).toBeInTheDocument()
    expect(within(skillsDialog).getByText('OWASP ZAP')).toBeInTheDocument()
    expect(within(skillsDialog).getByText('Cloud and Infrastructure')).toBeInTheDocument()
    expect(within(skillsDialog).getByText('Microsoft Azure CLI')).toBeInTheDocument()
    expect(skillsDialog).not.toHaveTextContent('OWASP Juice Shop')
    expect(skillsDialog).not.toHaveTextContent(/\d+%/)
  })

  it('opens project detail views and exposes validated repository/contact links', async () => {
    const user = userEvent.setup()
    render(<Desktop renderTerminal={() => null} />)

    await user.click(screen.getByRole('button', { name: 'Open PROJECTS.exe' }))
    const projectsDialog = screen.getByRole('dialog')
    const projectDetails = [
      {
        title: 'OWASP ZAP Web Application Security Assessment',
        status: 'implemented',
        detail: 'OWASP Juice Shop',
      },
      {
        title: 'Cybersecurity Big Data & SOC',
        status: 'in-progress',
        detail: 'Pending pipeline components',
      },
      {
        title: 'SESAME Shop / Cloud Automation & Orchestration',
        status: 'implemented',
        detail: 'Ansible Vault',
      },
      {
        title: 'ACHAT / DevSecOps Backend',
        status: 'implemented',
        detail: 'Spring Boot 2.5.3',
      },
      {
        title: 'CYBERTRACK',
        status: 'planned',
        detail: 'Proposed technology direction',
      },
      {
        title: 'AegisOps',
        status: 'concept',
        detail: 'GitHub repository (empty)',
      },
      {
        title: 'Network Monitoring & Asset Discovery',
        status: 'planned',
        detail: 'Planned objective',
      },
    ]

    for (const project of projectDetails) {
      await user.click(
        within(projectsDialog).getByRole('button', {
          name: `View details for ${project.title}`,
        }),
      )
      expect(
        within(projectsDialog).getByRole('heading', { name: project.title }),
      ).toBeInTheDocument()
      expect(within(projectsDialog).getByText(project.status)).toBeInTheDocument()
      expect(within(projectsDialog).getByText(project.detail)).toBeInTheDocument()
      await user.click(
        within(projectsDialog).getByRole('button', { name: 'Back to project list' }),
      )
    }

    await user.click(screen.getByRole('button', { name: 'Close PROJECTS.exe' }))
    await user.click(screen.getByRole('button', { name: 'Open CONTACT.exe' }))
    const contactDialog = screen.getByRole('dialog')

    expect(
      within(contactDialog).getByRole('link', { name: 'omar.bouhdida@sesame.com.tn' }),
    ).toHaveAttribute('href', 'mailto:omar.bouhdida@sesame.com.tn')
    expect(
      within(contactDialog).getByRole('link', { name: '+216 26 762 951' }),
    ).toHaveAttribute('href', 'tel:+21626762951')
    const linkedIn = within(contactDialog).getByRole('link', { name: 'LinkedIn' })
    expect(linkedIn).toHaveAttribute('href', 'https://www.linkedin.com/in/omarbouhdida/')
    expect(linkedIn).toHaveAttribute('target', '_blank')
    expect(linkedIn).toHaveAttribute('rel', 'noopener noreferrer')
    const github = within(contactDialog).getByRole('link', { name: 'GitHub' })
    expect(github).toHaveAttribute('href', 'https://github.com/omar-bouhdida')
    expect(github).toHaveAttribute('target', '_blank')
    expect(github).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('passes preview navigation to its terminal content', async () => {
    const user = userEvent.setup()
    const renderTerminal = vi.fn((open: (id: AppId) => void) => (
      <button type="button" onClick={() => open('projects')}>
        Open project preview
      </button>
    ))
    render(<Desktop renderTerminal={renderTerminal} />)

    await user.click(screen.getByRole('button', { name: 'Open project preview' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(renderTerminal).toHaveBeenCalled()
  })
})
