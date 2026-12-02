import type { Project } from './types'

export const projects: Project[] = [
  {
    id: 'owasp-zap-assessment',
    title: 'OWASP ZAP Web Application Security Assessment',
    category: 'Web Application Security',
    summary:
      'Academic assessment of OWASP Juice Shop using OWASP ZAP, covering web application testing, vulnerability analysis, evidence collection, reporting and remediation recommendations.',
    status: 'implemented',
    technologies: [
      'OWASP ZAP',
      'OWASP Juice Shop',
      'Kali Linux',
      'Docker',
      'Linux',
      'Firefox',
    ],
    scope: {
      label: 'Documented work',
      items: [
        'OWASP ZAP setup and configuration',
        'OWASP Juice Shop deployment',
        'Security assessment',
        'Vulnerability analysis',
        'Evidence collection',
        'Report preparation',
        'Remediation recommendations',
        'Linux-based testing environment',
      ],
    },
  },
  {
    id: 'cybersecurity-big-data-soc',
    title: 'Cybersecurity Big Data & SOC',
    category: 'Security Operations / Big Data',
    summary:
      'Academic project exploring security-log ingestion, streaming and processing in a SOC-oriented environment. The Kafka path is validated; additional ingestion and storage components remain pending.',
    status: 'in-progress',
    technologies: [
      'Apache Kafka 4.1.1',
      'Docker Compose',
      'Ubuntu Linux',
      'OWASP Juice Shop',
    ],
    scope: {
      label: 'Validated Kafka setup',
      items: [
        'Kafka 4.1.1 in KRaft mode with a single broker',
        'security-logs topic created with 3 partitions and replication factor 1',
        'Producer/consumer test passed with 3 events',
        'Docker Compose environment working on the reference VM',
      ],
    },
    implementationDetails: [
      'The public repository currently marks Flume, Hadoop/HDFS, MySQL/Sqoop and CIC-IDS2017 preparation as pending.',
      'CIC-IDS2017 contains labeled network traffic/flow records; sample authentication logs are a separate planned input.',
    ],
    technologyDirection: {
      label: 'Pending pipeline components',
      items: ['Apache Flume', 'Hadoop HDFS', 'Apache Sqoop', 'MySQL'],
    },
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/omar-bouhdida/cybersecurity-bigdata',
      },
    ],
  },
  {
    id: 'sesame-shop-automation',
    title: 'SESAME Shop / Cloud Automation & Orchestration',
    category: 'Cloud Automation / DevOps',
    summary:
      'Infrastructure automation and configuration management project using Ansible to configure and manage web server environments.',
    status: 'implemented',
    technologies: ['Ansible', 'Docker', 'Linux', 'Nginx', 'Jinja2', 'Ansible Vault'],
    scope: {
      label: 'Documented work',
      items: [
        'Ansible roles and playbooks',
        'Inventory, group variables and host variables',
        'Jinja2 templates and Nginx configuration',
        'Handlers and user creation through loops',
        'Conditional maintenance page',
        'Sensitive configuration with Ansible Vault',
        'Docker-based local environments',
        'HTTP service verification',
      ],
    },
  },
  {
    id: 'achat-devsecops',
    title: 'ACHAT / DevSecOps Backend',
    category: 'DevSecOps / Backend Engineering',
    summary:
      'Spring Boot REST backend for the ACHAT project, using Spring Web and Spring Data JPA with a MySQL connector.',
    status: 'implemented',
    technologies: [
      'Spring Boot 2.5.3',
      'Java 8',
      'Spring Web',
      'Spring Data JPA',
      'MySQL',
      'Maven',
      'Springfox Swagger 3.0.0',
    ],
    scope: {
      label: 'Repository structure',
      items: ['REST controllers', 'Service layer', 'JPA repositories', 'Domain entities'],
    },
    implementationDetails: [
      'The inspected repository contains a Spring Boot backend and REST controller/service/repository/entity layers.',
      'No CI/CD or automated security pipeline configuration was present in the inspected repository.',
    ],
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/omar-bouhdida/achat-devsecops-project',
      },
    ],
  },
  {
    id: 'cybertrack',
    title: 'CYBERTRACK',
    category: 'Cybersecurity Platform',
    summary:
      'Planned cybersecurity learning and operations platform to organize technical learning, practical exercises, projects and professional development in a SOC-inspired workspace.',
    status: 'planned',
    roadmap: '100 days, five phases',
    scope: {
      label: 'Planned capabilities',
      items: [
        'Structured learning roadmap',
        'Security laboratory and project organization',
        'Cybersecurity knowledge base',
        'Cloud and DevSecOps learning sections',
        'Learning progress tracking and analytics',
      ],
    },
    technologyDirection: {
      label: 'Proposed technology direction',
      items: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Supabase',
        'PostgreSQL',
        'Docker',
        'GitHub',
      ],
    },
  },
  {
    id: 'aegisops',
    title: 'AegisOps',
    category: 'DevSecOps / Security Operations',
    summary:
      'Concept for organizing security findings, investigation workflows, cloud security monitoring and remediation activities for engineering teams.',
    status: 'concept',
    scope: {
      label: 'Proposed capabilities',
      items: [
        'Security findings organization',
        'Vulnerability investigation workflows',
        'DevSecOps integration',
        'Cloud security monitoring',
        'Remediation tracking',
        'Security operations dashboard',
      ],
    },
    technologyDirection: {
      label: 'Proposed technology direction',
      items: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'GitHub Actions'],
    },
    implementationDetails: [
      'The public repository is currently empty; capabilities and technologies remain proposals.',
    ],
    links: [
      {
        label: 'GitHub repository (empty)',
        href: 'https://github.com/omar-bouhdida/aegisops',
      },
    ],
  },
  {
    id: 'network-monitoring-asset-discovery',
    title: 'Network Monitoring & Asset Discovery',
    category: 'Network Security / Infrastructure Monitoring',
    summary:
      'Planned tool for network monitoring and asset discovery, intended to identify infrastructure assets and provide visibility into network environments.',
    status: 'planned',
    scope: {
      label: 'Planned objective',
      items: ['Network asset discovery', 'Infrastructure visibility'],
    },
  },
]
