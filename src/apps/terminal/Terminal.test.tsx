import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Terminal } from './Terminal'

describe('simulated portfolio terminal', () => {
  it('renders a compact welcome and makes the command input immediately available', () => {
    const { container } = render(<Terminal />)
    const welcomeLines = container.querySelectorAll('.terminal-welcome-line')

    expect(welcomeLines).toHaveLength(3)
    expect(welcomeLines[0]).toHaveTextContent('[OK] Digital environment initialized')
    expect(welcomeLines[1]).toHaveTextContent('[OK] Terminal interface ready')
    expect(welcomeLines[2]).toHaveTextContent('[OK] Portfolio modules loaded')
    expect(screen.getByText(/Welcome to BOUHDIDA/)).toBeInTheDocument()
    expect(screen.getByText(/no SSH connection or system access/)).toBeInTheDocument()
    expect(
      screen.getByRole('textbox', {
        name: 'Enter a command in the BOUHDIDA simulated terminal',
      }),
    ).toBeInTheDocument()
  })

  it('executes a command and renders output as text', async () => {
    const user = userEvent.setup()
    render(<Terminal />)
    const input = screen.getByRole('textbox', {
      name: 'Enter a command in the BOUHDIDA simulated terminal',
    })

    await user.type(input, 'whoami{Enter}')
    expect(screen.getAllByText('Omar BOUHDIDA')).toHaveLength(2)
    expect(screen.queryByText(/Digital environment initialized/)).not.toBeInTheDocument()
    expect(
      screen.getAllByText('Cybersecurity & Cloud Computing Engineering Student'),
    ).toHaveLength(2)
    expect(
      screen.getByText('Engineering studies in Cloud Computing and Cybersecurity'),
    ).toBeInTheDocument()
    await user.type(input, 'about{Enter}')
    expect(
      screen.getByText(
        /focused on cybersecurity and cloud computing, with an academic background/,
        { selector: '.command-output' },
      ),
    ).toBeInTheDocument()
    expect(input).toHaveAttribute('enterKeyHint', 'go')
  })

  it('supports command history with arrow keys', async () => {
    const user = userEvent.setup()
    render(<Terminal />)
    const input = screen.getByRole('textbox', {
      name: 'Enter a command in the BOUHDIDA simulated terminal',
    })

    await user.type(input, 'help{Enter}')
    await user.type(input, 'whoami{Enter}')
    await user.type(input, 'unsent draft')
    await user.click(input)
    await user.keyboard('{ArrowUp}')
    expect(input).toHaveValue('whoami')
    await user.keyboard('{ArrowUp}')
    expect(input).toHaveValue('help')
    await user.keyboard('{ArrowDown}')
    expect(input).toHaveValue('whoami')
    await user.keyboard('{ArrowDown}')
    expect(input).toHaveValue('unsent draft')
  })

  it('suggests allowlisted commands and completes a unique match with Tab', async () => {
    const user = userEvent.setup()
    render(<Terminal />)
    const input = screen.getByRole('textbox', {
      name: 'Enter a command in the BOUHDIDA simulated terminal',
    })

    await user.type(input, 'pro')
    expect(
      screen.getByRole('button', { name: 'Use projects command suggestion' }),
    ).toBeInTheDocument()
    await user.keyboard('{Tab}')
    expect(input).toHaveValue('projects')
    expect(
      screen.queryByRole('group', { name: 'Command suggestions' }),
    ).not.toBeInTheDocument()
  })

  it('lets a visitor choose an ambiguous suggestion accessibly', async () => {
    const user = userEvent.setup()
    render(<Terminal />)
    const input = screen.getByRole('textbox', {
      name: 'Enter a command in the BOUHDIDA simulated terminal',
    })

    await user.type(input, 'c')
    await user.keyboard('{Tab}')
    const suggestion = screen.getByRole('button', {
      name: 'Use career command suggestion',
    })
    expect(suggestion).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(input).toHaveValue('career')
    expect(input).toHaveFocus()
  })

  it('renders unknown commands as an announced error and supports clear', async () => {
    const user = userEvent.setup()
    const { container } = render(<Terminal />)
    const input = screen.getByRole('textbox', {
      name: 'Enter a command in the BOUHDIDA simulated terminal',
    })

    await user.type(input, '<img src=x onerror=alert(1)>{Enter}')
    expect(container.querySelector('.command-error')).toHaveTextContent(
      'command not found:',
    )
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    await user.type(input, 'clear{Enter}')
    expect(screen.queryByText(/command not found:/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Welcome to BOUHDIDA/)).not.toBeInTheDocument()
  })

  it('scrolls new output only while the visitor is already near the bottom', async () => {
    const user = userEvent.setup()
    const { container } = render(<Terminal />)
    const input = screen.getByRole('textbox', {
      name: 'Enter a command in the BOUHDIDA simulated terminal',
    })
    const output = container.querySelector('.terminal-output')
    expect(output).not.toBeNull()
    if (!output) return

    Object.defineProperty(output, 'scrollHeight', { configurable: true, value: 500 })
    Object.defineProperty(output, 'clientHeight', { configurable: true, value: 100 })
    await user.type(input, 'help{Enter}')
    await waitFor(() => expect(output.scrollTop).toBe(400))

    output.scrollTop = 100
    fireEvent.scroll(output)
    await user.type(input, 'whoami{Enter}')
    expect(output.scrollTop).toBe(100)
  })

  it('allows the visitor to toggle the CRT scanline effect', async () => {
    const user = userEvent.setup()
    const { container } = render(<Terminal />)
    const terminalCard = container.querySelector('.terminal-card')
    const toggle = screen.getByRole('button', { name: 'Disable CRT scanlines' })

    expect(terminalCard).toHaveClass('has-crt')
    await user.click(toggle)
    expect(terminalCard).not.toHaveClass('has-crt')
    expect(screen.getByRole('button', { name: 'Enable CRT scanlines' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })
})
