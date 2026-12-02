import { Activity, ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { career } from '../../content/career'
import { contact } from '../../content/contact'
import { education } from '../../content/education'
import { experience } from '../../content/experience'
import { profile } from '../../content/profile'
import { projects } from '../../content/projects'
import { skillCategories } from '../../content/skills'
import type { ExternalLink, Project } from '../../content/types'
import { isSafeExternalUrl } from '../../lib/safeUrl'
import type { AppId } from '../registry/appRegistry'

function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="empty-state">
      <Activity size={18} aria-hidden="true" />
      <div>
        <strong>{title}</strong>
        <p>{message}</p>
      </div>
    </div>
  )
}

function ExternalLinks({ links }: { links: ExternalLink[] }) {
  const safeLinks = links.filter(({ href }) => isSafeExternalUrl(href))
  if (safeLinks.length === 0) return null

  return (
    <ul className="preview-link-list">
      {safeLinks.map(({ label, href }) => (
        <li key={`${label}-${href}`}>
          <a
            href={href}
            target={href.startsWith('https:') ? '_blank' : undefined}
            rel="noopener noreferrer"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

function IdentityContent() {
  const currentEducation = education.find(({ status }) => status === 'in-progress')

  return (
    <div className="preview-data">
      <dl className="preview-facts">
        <div>
          <dt>Name</dt>
          <dd>{profile.name}</dd>
        </div>
        <div>
          <dt>Professional positioning</dt>
          <dd>{profile.positioning}</dd>
        </div>
        <div>
          <dt>Academic direction</dt>
          <dd>{profile.academicDirection}</dd>
        </div>
        {currentEducation ? (
          <div>
            <dt>Institution</dt>
            <dd>{currentEducation.institution}</dd>
          </div>
        ) : null}
        {currentEducation?.expectedGraduation ? (
          <div>
            <dt>Expected graduation</dt>
            <dd>{currentEducation.expectedGraduation}</dd>
          </div>
        ) : null}
      </dl>
      <ProjectDetailsList label="Professional interests" items={profile.interests} />
    </div>
  )
}

function ProjectDetailsList({ label, items }: { label: string; items: string[] }) {
  return (
    <section className="preview-project-section">
      <h5>{label}</h5>
      <ul className="preview-detail-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

function ProjectDetails({ project, onBack }: { project: Project; onBack: () => void }) {
  return (
    <div className="preview-data">
      <button
        className="preview-back-button"
        type="button"
        aria-label="Back to project list"
        onClick={onBack}
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Back to project list
      </button>
      <article className="preview-record">
        <h4>{project.title}</h4>
        <dl className="preview-facts">
          {project.category ? (
            <div>
              <dt>Category</dt>
              <dd>{project.category}</dd>
            </div>
          ) : null}
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>
        <p className="preview-summary">{project.summary}</p>
        {project.roadmap ? (
          <p className="preview-record-detail">
            <strong>Roadmap:</strong> {project.roadmap}
          </p>
        ) : null}
        {project.technologies?.length ? (
          <ProjectDetailsList label="Technologies" items={project.technologies} />
        ) : null}
        {project.scope ? (
          <ProjectDetailsList label={project.scope.label} items={project.scope.items} />
        ) : null}
        {project.implementationDetails?.length ? (
          <ProjectDetailsList
            label="Implementation details"
            items={project.implementationDetails}
          />
        ) : null}
        {project.technologyDirection ? (
          <ProjectDetailsList
            label={project.technologyDirection.label}
            items={project.technologyDirection.items}
          />
        ) : null}
        {project.links?.length ? <ExternalLinks links={project.links} /> : null}
      </article>
    </div>
  )
}

function ProjectsContent() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const selectedProject = projects.find(({ id }) => id === selectedProjectId)

  if (projects.length === 0) {
    return (
      <EmptyState
        title="No project records"
        message="No project records are available."
      />
    )
  }

  if (selectedProject) {
    return (
      <ProjectDetails
        project={selectedProject}
        onBack={() => setSelectedProjectId(null)}
      />
    )
  }

  return (
    <div className="preview-data">
      {projects.map((project) => (
        <article className="preview-record" key={project.id}>
          <h4>{project.title}</h4>
          {project.category ? <p>{project.category}</p> : null}
          <p className="preview-record-detail">
            <strong>Status:</strong> {project.status}
          </p>
          <button
            className="preview-project-open"
            type="button"
            aria-label={`View details for ${project.title}`}
            onClick={() => setSelectedProjectId(project.id)}
          >
            View details
          </button>
        </article>
      ))}
    </div>
  )
}

function EducationContent() {
  if (education.length === 0) {
    return (
      <EmptyState
        title="No education records"
        message="No education records are available."
      />
    )
  }

  return (
    <div className="preview-data">
      {education.map((entry) => (
        <article className="preview-record" key={entry.id}>
          <h4>{entry.institution}</h4>
          <p className="preview-record-status">
            {entry.status === 'completed' ? 'COMPLETED' : 'IN PROGRESS'}
          </p>
          {entry.qualification ? <p>{entry.qualification}</p> : null}
          {entry.period ? <p>{entry.period}</p> : null}
          <dl className="preview-facts">
            {entry.academicLevel ? (
              <div>
                <dt>Academic level</dt>
                <dd>{entry.academicLevel}</dd>
              </div>
            ) : null}
            {entry.specialization ? (
              <div>
                <dt>Specialization</dt>
                <dd>{entry.specialization}</dd>
              </div>
            ) : null}
            {entry.expectedGraduation ? (
              <div>
                <dt>Expected graduation</dt>
                <dd>{entry.expectedGraduation}</dd>
              </div>
            ) : null}
          </dl>
          {entry.notes?.length ? (
            <ul className="preview-detail-list">
              {entry.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  )
}

function SkillsContent() {
  if (skillCategories.length === 0) {
    return (
      <EmptyState
        title="No skills inventory"
        message="No categorized technical skills are available."
      />
    )
  }

  return (
    <div className="preview-data">
      {skillCategories.map((category) => (
        <section className="preview-record" key={category.id}>
          <h4>{category.label}</h4>
          {category.skills.length > 0 ? (
            <ul className="preview-detail-list">
              {category.skills.map(({ name, note }) => (
                <li key={name}>
                  {name}
                  {note ? ` — ${note}` : ''}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  )
}

function ExperienceContent() {
  if (experience.length === 0) {
    return (
      <EmptyState
        title="Professional experience pending verification"
        message="No verified professional experience details are available."
      />
    )
  }

  return (
    <div className="preview-data">
      {experience.map((entry) => (
        <article className="preview-record" key={entry.id}>
          <h4>{entry.title}</h4>
          <p>{entry.organization}</p>
          <p>{entry.role}</p>
          {entry.period ? <p>{entry.period}</p> : null}
          <p>{entry.description}</p>
        </article>
      ))}
    </div>
  )
}

function CareerContent() {
  return (
    <div className="preview-data">
      <section className="preview-record">
        <h4>Career objective</h4>
        <p className="preview-record-status">GOAL · NOT EMPLOYMENT EXPERIENCE</p>
        <dl className="preview-facts">
          <div>
            <dt>Target</dt>
            <dd>{career.target}</dd>
          </div>
          <div>
            <dt>Duration</dt>
            <dd>{career.duration}</dd>
          </div>
          <div>
            <dt>Preferred start</dt>
            <dd>{career.preferredStart}</dd>
          </div>
        </dl>
        <ProjectDetailsList label="Professional focus" items={profile.interests} />
      </section>
    </div>
  )
}

function TerminalContent() {
  return (
    <dl className="preview-facts">
      <div>
        <dt>Mode</dt>
        <dd>Local portfolio simulation</dd>
      </div>
      <div>
        <dt>Commands</dt>
        <dd>Fixed allowlist</dd>
      </div>
      <div>
        <dt>System access</dt>
        <dd>No real shell, host, or network access</dd>
      </div>
      <div>
        <dt>Next step</dt>
        <dd>Type help in the active terminal</dd>
      </div>
    </dl>
  )
}

function ContactContent() {
  if (!contact) {
    return (
      <EmptyState
        title="No approved contact channels"
        message="An email address, profile links, or CV have not been supplied for public display."
      />
    )
  }

  const links: ExternalLink[] = [
    ...(contact.phone ? [contact.phone] : []),
    ...(contact.linkedin ? [contact.linkedin] : []),
    ...(contact.github ? [contact.github] : []),
  ]
  if (contact.email)
    links.unshift({ label: contact.email, href: `mailto:${contact.email}` })

  return links.length > 0 ? (
    <ExternalLinks links={links} />
  ) : (
    <EmptyState
      title="No approved contact channels"
      message="No contact details are available for public display."
    />
  )
}

export function PreviewContent({ appId }: { appId: AppId }) {
  switch (appId) {
    case 'identity':
      return <IdentityContent />
    case 'projects':
      return <ProjectsContent />
    case 'education':
      return <EducationContent />
    case 'skills':
      return <SkillsContent />
    case 'experience':
      return <ExperienceContent />
    case 'terminal':
      return <TerminalContent />
    case 'career':
      return <CareerContent />
    case 'contact':
      return <ContactContent />
  }
}
