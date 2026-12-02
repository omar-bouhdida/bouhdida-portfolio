import type { SkillCategory } from './types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    skills: [
      { name: 'OWASP ZAP' },
      { name: 'Web application security assessment' },
      { name: 'Vulnerability analysis' },
      { name: 'Security testing' },
      { name: 'Security evidence collection' },
      { name: 'Security reporting' },
      { name: 'Remediation recommendations' },
    ],
  },
  {
    id: 'cloud-infrastructure',
    label: 'Cloud and Infrastructure',
    skills: [
      { name: 'Cloud computing concepts' },
      { name: 'Microsoft Azure CLI' },
      { name: 'Terraform' },
      { name: 'VirtualBox' },
      { name: 'Linux infrastructure' },
    ],
  },
  {
    id: 'devops-automation',
    label: 'DevOps and Automation',
    skills: [
      { name: 'Docker' },
      { name: 'Ansible' },
      { name: 'Jenkins' },
      { name: 'Infrastructure configuration' },
      { name: 'Configuration management' },
      { name: 'CI/CD concepts' },
    ],
  },
  {
    id: 'container-orchestration',
    label: 'Container Orchestration',
    skills: [{ name: 'Kubernetes' }, { name: 'Helm' }],
  },
  {
    id: 'security-operations-big-data',
    label: 'Security Operations and Big Data',
    skills: [
      { name: 'Apache Kafka' },
      { name: 'Apache Flume' },
      { name: 'Security log ingestion' },
      { name: 'Event streaming concepts' },
      { name: 'SOC-oriented project work' },
    ],
  },
  {
    id: 'programming-backend',
    label: 'Programming and Backend',
    skills: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'Spring Boot' },
      { name: 'FastAPI' },
      { name: 'Flask' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [{ name: 'React' }, { name: 'Next.js' }, { name: 'Node.js' }],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: [{ name: 'PostgreSQL' }, { name: 'JPA' }, { name: 'Hibernate' }],
  },
  {
    id: 'development-collaboration',
    label: 'Development and Collaboration Tools',
    skills: [{ name: 'Git' }, { name: 'GitHub' }],
  },
]
