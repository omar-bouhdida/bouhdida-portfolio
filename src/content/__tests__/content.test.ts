import { describe, expect, it } from 'vitest'
import { career } from '../career'
import { contact } from '../contact'
import { education } from '../education'
import { experience } from '../experience'
import { profile } from '../profile'
import { projects } from '../projects'
import { skillCategories } from '../skills'
import { isSafeExternalUrl } from '../../lib/safeUrl'

describe('published portfolio content', () => {
  it('contains the verified cybersecurity and cloud profile', () => {
    expect(profile).toEqual({
      name: 'Omar BOUHDIDA',
      brand: 'BOUHDIDA',
      headline: 'Cybersecurity & Cloud Computing Engineering Student',
      academicDirection: 'Engineering studies in Cloud Computing and Cybersecurity',
      positioning:
        'Engineering student at SESAME University focused on cybersecurity and cloud computing, with an academic background in computer science and multimedia and practical project experience in software development, infrastructure automation and security.',
      interests: [
        'Cybersecurity Engineering',
        'Cloud Infrastructure',
        'Cloud Security',
        'DevSecOps',
        'Security Operations Center (SOC)',
        'Network Monitoring',
        'Infrastructure Automation',
        'Vulnerability Assessment',
        'Secure software engineering',
      ],
    })
  })

  it('contains the completed and in-progress education timeline', () => {
    expect(education).toEqual([
      {
        id: 'licence-informatique-multimedia',
        institution: 'Université SESAME',
        qualification: 'Licence Informatique et Multimédia',
        status: 'completed',
        period: '2021–2024',
      },
      {
        id: 'engineering-cloud-cybersecurity',
        institution: 'SESAME University',
        qualification: 'Engineering studies',
        status: 'in-progress',
        specialization: 'Cloud Computing and Cybersecurity',
        expectedGraduation: 'Summer 2027',
        academicLevel: 'Engineering student',
      },
    ])
  })

  it('contains only the seven cybersecurity and cloud project records', () => {
    expect(projects.map(({ title, status }) => [title, status])).toEqual([
      ['OWASP ZAP Web Application Security Assessment', 'implemented'],
      ['Cybersecurity Big Data & SOC', 'in-progress'],
      ['SESAME Shop / Cloud Automation & Orchestration', 'implemented'],
      ['ACHAT / DevSecOps Backend', 'implemented'],
      ['CYBERTRACK', 'planned'],
      ['AegisOps', 'concept'],
      ['Network Monitoring & Asset Discovery', 'planned'],
    ])
    expect(
      projects.every(({ status }) =>
        ['completed', 'implemented', 'in-progress', 'planned', 'concept'].includes(
          status,
        ),
      ),
    ).toBe(true)
    expect(projects.every((project) => project.id.match(/^[a-z0-9-]{1,64}$/))).toBe(true)
    expect(new Set(projects.map(({ id }) => id)).size).toBe(projects.length)

    expect(projects[0]).toMatchObject({
      category: 'Web Application Security',
      technologies: [
        'OWASP ZAP',
        'OWASP Juice Shop',
        'Kali Linux',
        'Docker',
        'Linux',
        'Firefox',
      ],
      scope: {
        items: expect.arrayContaining([
          'Vulnerability analysis',
          'Evidence collection',
          'Report preparation',
          'Remediation recommendations',
        ]),
      },
    })
    expect(projects[1]).toMatchObject({
      status: 'in-progress',
      technologies: [
        'Apache Kafka 4.1.1',
        'Docker Compose',
        'Ubuntu Linux',
        'OWASP Juice Shop',
      ],
      scope: {
        items: expect.arrayContaining([
          'Kafka 4.1.1 in KRaft mode with a single broker',
          'security-logs topic created with 3 partitions and replication factor 1',
          'Producer/consumer test passed with 3 events',
        ]),
      },
      technologyDirection: {
        label: 'Pending pipeline components',
        items: expect.arrayContaining([
          'Apache Flume',
          'Hadoop HDFS',
          'Apache Sqoop',
          'MySQL',
        ]),
      },
    })
    expect(projects[2].technologies).toEqual([
      'Ansible',
      'Docker',
      'Linux',
      'Nginx',
      'Jinja2',
      'Ansible Vault',
    ])
    expect(projects[3]).toMatchObject({
      status: 'implemented',
      technologies: expect.arrayContaining([
        'Spring Boot 2.5.3',
        'Spring Data JPA',
        'MySQL',
      ]),
      implementationDetails: expect.arrayContaining([
        'No CI/CD or automated security pipeline configuration was present in the inspected repository.',
      ]),
      links: [
        {
          href: 'https://github.com/omar-bouhdida/achat-devsecops-project',
        },
      ],
    })
    expect(projects[4].technologyDirection?.label).toBe('Proposed technology direction')
    expect(projects[5]).toMatchObject({
      status: 'concept',
      implementationDetails: [
        'The public repository is currently empty; capabilities and technologies remain proposals.',
      ],
    })
    expect(projects[6]).toMatchObject({
      status: 'planned',
      category: 'Network Security / Infrastructure Monitoring',
    })
    expect(projects.some(({ title }) => title === 'Flask-ToDo-App')).toBe(false)
    expect(projects.some(({ title }) => title === 'Ecommerce-WebSite')).toBe(false)
  })

  it('keeps vulnerable targets in project details and out of skills', () => {
    const skillNames = skillCategories.flatMap(({ skills }) =>
      skills.map(({ name }) => name),
    )

    expect(skillNames).not.toContain('OWASP Juice Shop')
    expect(skillNames).toContain('OWASP ZAP')
    expect(skillNames).toContain('Vulnerability analysis')
  })

  it('contains the requested professional skills categories without proficiency claims', () => {
    expect(skillCategories.map(({ label }) => label)).toEqual([
      'Cybersecurity',
      'Cloud and Infrastructure',
      'DevOps and Automation',
      'Container Orchestration',
      'Security Operations and Big Data',
      'Programming and Backend',
      'Frontend',
      'Databases',
      'Development and Collaboration Tools',
    ])
    const skillNames = skillCategories.flatMap(({ skills }) =>
      skills.map(({ name }) => name),
    )
    expect(skillNames).toEqual(
      expect.arrayContaining([
        'Microsoft Azure CLI',
        'Terraform',
        'Docker',
        'Ansible',
        'Jenkins',
        'Kubernetes',
        'Helm',
        'Apache Kafka',
        'Apache Flume',
        'Spring Boot',
        'FastAPI',
        'Flask',
        'Next.js',
        'PostgreSQL',
        'JPA',
        'Hibernate',
        'Git',
        'GitHub',
      ]),
    )
    expect(skillCategories.flatMap(({ skills }) => skills)).not.toContainEqual(
      expect.objectContaining({ level: expect.anything() }),
    )
  })

  it('contains the approved email, telephone, LinkedIn, and GitHub links', () => {
    expect(contact).toEqual({
      email: 'omar.bouhdida@sesame.com.tn',
      phone: {
        label: '+216 26 762 951',
        href: 'tel:+21626762951',
      },
      linkedin: {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/omarbouhdida/',
      },
      github: {
        label: 'GitHub',
        href: 'https://github.com/omar-bouhdida',
      },
    })
    expect(
      [
        `mailto:${contact?.email}`,
        contact?.phone?.href,
        contact?.linkedin?.href,
        contact?.github?.href,
      ].every((href) => href && isSafeExternalUrl(href)),
    ).toBe(true)
  })

  it('contains the PFE goal without location or AI-focused preferences', () => {
    expect(career).toEqual({
      target: 'Final-year engineering internship (PFE)',
      duration: '5–6 months',
      preferredStart: 'January 2027',
    })
  })

  it('keeps unverified professional experience unpublished', () => {
    expect(experience).toEqual([])
  })

  it('excludes removed material from all published content', () => {
    const publishedContent = JSON.stringify({
      profile,
      education,
      projects,
      skillCategories,
      career,
      contact,
      experience,
    })

    expect(publishedContent).not.toMatch(
      /AI Agents|Applied LLM|AI-assisted|Location preferences|Tunisia|Europe|Canada|Remote|Challenge Projets|Délégué|EUKLYDIA|CERTIFICATIONS\.exe|LABS\.exe|ARCADE\.exe/i,
    )
  })
})
