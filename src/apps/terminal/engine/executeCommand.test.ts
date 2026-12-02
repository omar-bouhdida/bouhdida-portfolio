import { describe, expect, it } from 'vitest'
import { executeCommand, getCommandSuggestions } from './executeCommand'

describe('executeCommand', () => {
  it('returns the cybersecurity and cloud profile', () => {
    expect(executeCommand('whoami').output).toEqual([
      'Omar BOUHDIDA',
      'Cybersecurity & Cloud Computing Engineering Student',
    ])
    expect(executeCommand('about').output.join(' ')).toContain('Cloud Security')
    expect(executeCommand('about').output.join(' ')).toContain('DevSecOps')
    expect(executeCommand('about').output.join(' ')).not.toMatch(/AI Agents|Applied LLM/i)
  })

  it('provides the supported command reference and project summaries', () => {
    const help = executeCommand('help').output.join(' ')
    for (const command of [
      'whoami',
      'about',
      'projects',
      'education',
      'skills',
      'experience',
      'career',
      'contact',
      'neofetch',
      'clear',
      'projects --all',
    ]) {
      expect(help).toContain(command)
    }
    expect(help).not.toContain('certifications')
    expect(executeCommand('projects').output[0]).toBe('Projects: 7 records')
    expect(executeCommand('projects').output.join('\n')).toContain(
      'ACHAT / DevSecOps Backend',
    )
    expect(executeCommand('projects').output.join('\n')).toContain(
      "Use 'projects --all' to see descriptions and details.",
    )

    const allProjects = executeCommand('projects --all').output.join('\n')
    expect(allProjects).toContain('OWASP ZAP Web Application Security Assessment')
    expect(allProjects).toContain('Cybersecurity Big Data & SOC')
    expect(allProjects).toContain('Status: in-progress')
    expect(allProjects).toContain('Status: planned')
    expect(allProjects).toContain('Status: concept')
    expect(allProjects).toContain('No CI/CD or automated security pipeline configuration')
    expect(allProjects).not.toContain('Flask-ToDo-App')
    expect(allProjects).not.toContain('AI-assisted')
  })

  it('shows education and categorized skills from the content modules', () => {
    expect(executeCommand('education').output).toEqual([
      'Université SESAME',
      '  Qualification: Licence Informatique et Multimédia',
      '  Status: completed',
      '  Period: 2021–2024',
      'SESAME University',
      '  Qualification: Engineering studies',
      '  Status: in-progress',
      '  Academic level: Engineering student',
      '  Specialization: Cloud Computing and Cybersecurity',
      '  Expected graduation: Summer 2027',
    ])

    const skills = executeCommand('skills').output.join('\n')
    expect(skills).toContain('Cybersecurity:')
    expect(skills).toContain('Cloud and Infrastructure:')
    expect(skills).toContain('Security Operations and Big Data:')
    expect(skills).toContain('Microsoft Azure CLI')
    expect(skills).toContain('Apache Kafka')
    expect(skills).toContain('Spring Boot')
    expect(skills).not.toContain('OWASP Juice Shop')
    expect(skills).not.toContain('%')
  })

  it('avoids publishing unverified experience and includes the PFE goal', () => {
    expect(executeCommand('experience').output).toEqual([
      'No verified professional experience details are available.',
    ])

    const career = executeCommand('career').output.join('\n')
    expect(career).toContain('Career objective (not employment experience)')
    expect(career).toContain('Preferred start: January 2027')
    expect(career).toContain('Cloud Security')
    expect(career).not.toMatch(/Tunisia|Europe|Canada|Remote|AI Agents|Applied LLM/i)
  })

  it('shows the confirmed contact channels', () => {
    expect(executeCommand('contact').output).toEqual([
      'Email: omar.bouhdida@sesame.com.tn',
      'Phone: +216 26 762 951',
      'LinkedIn: https://www.linkedin.com/in/omarbouhdida/',
      'GitHub: https://github.com/omar-bouhdida',
    ])
  })

  it('keeps neofetch a local portfolio display', () => {
    const neofetch = executeCommand('neofetch')
    expect(neofetch.asciiLogo?.join('\n')).toContain('B O U H D I D A')
    expect(neofetch.output).toEqual([
      'OS: BOUHDIDA / local portfolio simulation',
      'Host: Static single-page application',
      'User: Omar BOUHDIDA',
      'Role: Cybersecurity & Cloud Computing Engineering Student',
      'Focus: Engineering studies in Cloud Computing and Cybersecurity',
      'Shell: Allowlisted portfolio commands',
      'Network: No remote connection',
    ])
  })

  it('suggests only supported command names for partial input', () => {
    expect(getCommandSuggestions('pro')).toEqual(['projects'])
    expect(getCommandSuggestions('c')).toEqual(['career', 'contact', 'clear'])
    expect(getCommandSuggestions('projects')).toEqual([])
    expect(getCommandSuggestions('projects --all')).toEqual([])
  })

  it('reports removed and unknown commands without executing them', () => {
    expect(executeCommand('certifications').output[0]).toBe(
      'command not found: certifications',
    )
    expect(executeCommand('whoami; rm -rf /').output[0]).toBe(
      'command not found: whoami; rm -rf /',
    )
    expect(executeCommand('projects; whoami').output[0]).toContain('command not found:')
  })

  it('clears output for the clear command', () => {
    expect(executeCommand('clear')).toEqual({ output: [], clear: true })
  })
})
