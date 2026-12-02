import { ArrowDown, ArrowUp, ChevronRight, ScanLine } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { profile } from '../../content/profile'
import { executeCommand, getCommandSuggestions } from './engine/executeCommand'

type TerminalEntry = {
  id: number
  command: string
  output: string[]
  isError: boolean
  asciiLogo?: string[]
}

const welcomeLines = [
  'Digital environment initialized',
  'Terminal interface ready',
  'Portfolio modules loaded',
]
const autoScrollThreshold = 32

export function Terminal() {
  const [command, setCommand] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [crtEnabled, setCrtEnabled] = useState(true)
  const [entries, setEntries] = useState<TerminalEntry[]>([])
  const [showWelcome, setShowWelcome] = useState(true)
  const [announcement, setAnnouncement] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const firstSuggestionRef = useRef<HTMLButtonElement>(null)
  const terminalOutputRef = useRef<HTMLDivElement>(null)
  const shouldAutoScrollRef = useRef(true)
  const historyDraftRef = useRef('')
  const nextEntryId = useRef(0)
  const commandSuggestions = getCommandSuggestions(command)

  useEffect(() => {
    const output = terminalOutputRef.current
    if (output && shouldAutoScrollRef.current) {
      output.scrollTop = Math.max(0, output.scrollHeight - output.clientHeight)
    }
  }, [entries, showWelcome])

  function runCommand(value: string) {
    if (!value.trim()) return

    setShowWelcome(false)
    const result = executeCommand(value)
    setHistory((current) => [...current, value])
    setHistoryIndex(-1)
    if (result.clear) {
      shouldAutoScrollRef.current = true
      setEntries([])
      setAnnouncement('Terminal output cleared.')
      return
    }

    const isError = result.output[0]?.startsWith('command not found:') ?? false
    setEntries((current) => [
      ...current,
      {
        id: nextEntryId.current++,
        command: value,
        output: result.output,
        isError,
        asciiLogo: result.asciiLogo,
      },
    ])
    setAnnouncement(`${value}. ${result.output.join(' ')}`)
  }

  function submitCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    runCommand(command)
    setCommand('')
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (history.length === 0) return
      if (historyIndex < 0) historyDraftRef.current = command
      const nextIndex =
        historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIndex)
      setCommand(history[nextIndex] ?? '')
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex < 0) return
      const nextIndex = historyIndex + 1
      if (nextIndex >= history.length) {
        setHistoryIndex(-1)
        setCommand(historyDraftRef.current)
      } else {
        setHistoryIndex(nextIndex)
        setCommand(history[nextIndex] ?? '')
      }
    } else if (event.key === 'Tab' && commandSuggestions.length === 1) {
      event.preventDefault()
      setCommand(commandSuggestions[0])
    } else if (event.key === 'Tab' && commandSuggestions.length > 1) {
      event.preventDefault()
      firstSuggestionRef.current?.focus()
    }
  }

  function chooseSuggestion(suggestion: string) {
    setCommand(suggestion)
    setHistoryIndex(-1)
    inputRef.current?.focus()
  }

  function updateScrollPosition() {
    const output = terminalOutputRef.current
    if (!output) return

    shouldAutoScrollRef.current =
      output.scrollHeight - output.scrollTop - output.clientHeight <= autoScrollThreshold
  }

  return (
    <section
      className={`terminal-card${crtEnabled ? ' has-crt' : ''}`}
      aria-label="BOUHDIDA simulated terminal"
    >
      <header className="terminal-toolbar">
        <div className="terminal-tab">
          <span className="terminal-tab-indicator" aria-hidden="true" />
          <span>bouhdida@system</span>
          <span className="terminal-tab-path">: ~</span>
        </div>
        <div className="terminal-toolbar-status">
          <button
            type="button"
            className="crt-toggle"
            aria-label={`${crtEnabled ? 'Disable' : 'Enable'} CRT scanlines`}
            aria-pressed={crtEnabled}
            onClick={() => setCrtEnabled((enabled) => !enabled)}
          >
            <ScanLine size={14} aria-hidden="true" />
            <span>SCANLINES</span>
          </button>
          <span>LOCAL SIMULATION</span>
          <span className="terminal-window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
      </header>

      <div className="terminal-screen">
        <div className="terminal-session-heading">
          <p className="terminal-label">BOUHDIDA / PERSONAL CYBERSECURITY WORKSTATION</p>
          <p className="terminal-disclaimer">
            Interactive simulation — no SSH connection or system access is made.
          </p>
        </div>

        <div className="terminal-identity">
          <p className="terminal-identity-label">SYSTEM IDENTITY</p>
          <h1>{profile.name}</h1>
          <p className="terminal-role">{profile.headline}</p>
          <div className="terminal-specialties">
            <span>{profile.academicDirection}</span>
          </div>
        </div>

        <div
          ref={terminalOutputRef}
          className="terminal-output"
          onScroll={updateScrollPosition}
        >
          {showWelcome ? (
            <div className="terminal-welcome">
              {welcomeLines.map((line) => (
                <p className="terminal-welcome-line" key={line}>
                  <span>[OK]</span> {line}
                </p>
              ))}
              <p className="terminal-welcome-help">
                Welcome to BOUHDIDA. Type <kbd>help</kbd> to explore available commands.
              </p>
            </div>
          ) : null}
          {entries.map((entry) => (
            <div className="command-entry" key={entry.id}>
              <p className="command-echo">
                <span>bouhdida@system</span>:<span>~</span>$ {entry.command}
              </p>
              {entry.asciiLogo ? (
                <pre className="neofetch-logo">{entry.asciiLogo.join('\n')}</pre>
              ) : null}
              {entry.output.map((line, index) => (
                <p
                  className={
                    entry.isError ? 'command-output command-error' : 'command-output'
                  }
                  key={`${entry.id}-${index}`}
                >
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        {commandSuggestions.length > 0 ? (
          <div
            className="terminal-suggestions"
            role="group"
            aria-label="Command suggestions"
          >
            <span>Suggestions</span>
            {commandSuggestions.map((suggestion, index) => (
              <button
                type="button"
                key={suggestion}
                ref={index === 0 ? firstSuggestionRef : undefined}
                aria-label={`Use ${suggestion} command suggestion`}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => chooseSuggestion(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}

        <form className="terminal-prompt" onSubmit={submitCommand}>
          <label className="prompt-label" htmlFor="terminal-command">
            <span className="prompt-user">bouhdida@system</span>
            <span className="prompt-path">:~</span>
            <span className="prompt-symbol">$</span>
          </label>
          <input
            ref={inputRef}
            id="terminal-command"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="go"
            inputMode="text"
            aria-label="Enter a command in the BOUHDIDA simulated terminal"
            aria-describedby="terminal-hint"
            value={command}
            onChange={(event) => {
              setCommand(event.target.value)
              setHistoryIndex(-1)
              historyDraftRef.current = event.target.value
            }}
            onKeyDown={handleKeyDown}
          />
          <span className="terminal-cursor" aria-hidden="true" />
          <button type="submit" className="run-command" aria-label="Run command">
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        </form>
        <p id="terminal-hint" className="terminal-hint">
          <span>
            <ArrowUp size={12} aria-hidden="true" />
            <ArrowDown size={12} aria-hidden="true" />
            history
          </span>
          <span>
            Enter to execute · Type <kbd>help</kbd> for commands
          </span>
        </p>
        <span className="sr-only" role="status">
          {announcement}
        </span>
      </div>
    </section>
  )
}
