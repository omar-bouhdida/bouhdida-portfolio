import { describe, expect, it } from 'vitest'

describe('BOUHDIDA testing environment', () => {
  it('runs tests successfully', () => {
    expect(1 + 1).toBe(2)
  })

  it('supports DOM matchers', () => {
    const element = document.createElement('div')
    element.textContent = 'BOUHDIDA'

    document.body.appendChild(element)

    expect(element).toBeInTheDocument()
  })
})
