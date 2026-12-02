import { Command, LockKeyhole, Monitor, ShieldCheck, Wifi, X } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { appRegistry, type AppId, type AppManifest } from '../registry/appRegistry'
import { DigitalRain } from '../effects/DigitalRain'
import { PreviewContent } from './PreviewContent'

function formatCurrentTime() {
  return new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(new Date())
}

function PreviewWindow({ app, onClose }: { app: AppManifest; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const Icon = app.icon

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  return (
    <div className="preview-layer">
      <section
        className="preview-window"
        role="dialog"
        aria-modal="false"
        aria-labelledby="preview-title"
      >
        <header className="preview-titlebar">
          <div className="window-title">
            <Icon size={16} aria-hidden="true" />
            <h2 id="preview-title">{app.title}</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="icon-button"
            type="button"
            aria-label={`Close ${app.title}`}
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>
        <div className="preview-content">
          <div className={`preview-icon preview-icon-${app.accent}`}>
            <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <p className="eyebrow">APPLICATION PREVIEW / {app.id.toUpperCase()}</p>
          <h3>{app.title}</h3>
          <p className="preview-description">{app.description}</p>
          <PreviewContent appId={app.id} />
        </div>
      </section>
    </div>
  )
}

type DesktopProps = {
  renderTerminal: (openApplication: (id: AppId) => void) => ReactNode
}

export function Desktop({ renderTerminal }: DesktopProps) {
  const [openAppId, setOpenAppId] = useState<AppId | null>(null)
  const [currentTime, setCurrentTime] = useState(formatCurrentTime)
  const selectedApp = appRegistry.find((app) => app.id === openAppId)

  useEffect(() => {
    const clockInterval = window.setInterval(() => {
      setCurrentTime(formatCurrentTime())
    }, 30_000)

    return () => window.clearInterval(clockInterval)
  }, [])

  return (
    <main className="os-shell">
      <DigitalRain />
      <header className="system-header">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <Command size={19} strokeWidth={2.2} />
          </div>
          <div>
            <p className="brand-name">BOUHDIDA</p>
            <p className="brand-subtitle">PERSONAL CYBERSECURITY WORKSTATION</p>
          </div>
        </div>
        <div className="header-status" role="group" aria-label="System status">
          <span className="status-item">
            <span className="status-dot status-dot-green" aria-hidden="true" />
            LOCAL SESSION
          </span>
          <span className="status-item">
            <LockKeyhole size={14} aria-hidden="true" />
            SIMULATED / SECURE
          </span>
          <span className="version-label">v0.1.0 / WORKSTATION</span>
        </div>
      </header>

      <section className="workspace" aria-label="BOUHDIDA workstation">
        <div className="workspace-grid" aria-hidden="true" />
        <div className="workstation-layout">
          <section className="terminal-workspace" aria-label="BOUHDIDA terminal session">
            {renderTerminal(setOpenAppId)}
          </section>

          <aside className="launcher-panel" aria-labelledby="launcher-title">
            <div className="launcher-header">
              <div>
                <p className="eyebrow">SYSTEM / ACCESS NODES</p>
                <h2 id="launcher-title">Available modules</h2>
              </div>
              <span className="launcher-count">
                {String(appRegistry.length).padStart(2, '0')}
              </span>
            </div>
            <nav className="launcher-list" aria-label="System access nodes">
              {appRegistry.map((app) => {
                const Icon = app.icon
                const isSelected = app.id === openAppId
                return (
                  <button
                    className={`launcher-card launcher-card-${app.accent}${isSelected ? ' is-selected' : ''}`}
                    type="button"
                    key={app.id}
                    aria-label={`Open ${app.title}`}
                    aria-pressed={isSelected}
                    onClick={() => setOpenAppId(app.id)}
                  >
                    <span className="launcher-icon">
                      <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="launcher-info">
                      <strong>{app.title}</strong>
                      <span>{app.description}</span>
                    </span>
                    <span className="launcher-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                )
              })}
            </nav>
            <div className="local-node">
              <Monitor size={15} aria-hidden="true" />
              <span>NODE: LOCAL / PORTFOLIO ONLY</span>
            </div>
          </aside>
        </div>
      </section>

      <footer className="taskbar">
        <div className="taskbar-brand">
          <ShieldCheck size={18} aria-hidden="true" />
          <span>BOUHDIDA</span>
          <span className="taskbar-separator">/</span>
          <span className="taskbar-mode">SIMULATED SESSION</span>
        </div>
        <div className="taskbar-center" aria-live="polite">
          {selectedApp ? (
            <button
              className="taskbar-app is-active"
              type="button"
              onClick={() => setOpenAppId(selectedApp.id)}
            >
              <selectedApp.icon size={15} aria-hidden="true" />
              {selectedApp.title}
            </button>
          ) : (
            <span className="taskbar-idle">SHELL READY</span>
          )}
        </div>
        <div className="taskbar-status">
          <span>
            <Wifi size={15} aria-hidden="true" />
            LOCAL
          </span>
          <span className="taskbar-clock">{currentTime}</span>
        </div>
      </footer>

      {selectedApp ? (
        <PreviewWindow app={selectedApp} onClose={() => setOpenAppId(null)} />
      ) : null}
    </main>
  )
}
