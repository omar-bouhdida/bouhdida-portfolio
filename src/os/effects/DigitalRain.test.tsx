import { afterEach, describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import { DigitalRain } from './DigitalRain'

const originalDevicePixelRatio = window.devicePixelRatio

function setupCanvasEnvironment(reducedMotion = false) {
  const callbacks = new Map<number, FrameRequestCallback>()
  let nextFrameId = 0
  const requestFrame = vi.fn((callback: FrameRequestCallback) => {
    nextFrameId += 1
    callbacks.set(nextFrameId, callback)
    return nextFrameId
  })
  const cancelFrame = vi.fn((frameId: number) => {
    callbacks.delete(frameId)
  })
  const fillText = vi.fn<(text: string, x: number, y: number) => void>()
  const mediaQuery = {
    matches: reducedMotion,
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
  } as unknown as MediaQueryList
  const context = {
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    fillText,
    setTransform: vi.fn(),
    fillStyle: '',
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
    font: '',
    textBaseline: 'top',
  } as unknown as CanvasRenderingContext2D

  vi.stubGlobal('requestAnimationFrame', requestFrame)
  vi.stubGlobal('cancelAnimationFrame', cancelFrame)
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mediaQuery),
  )
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context)

  return { callbacks, cancelFrame, context, fillText, mediaQuery, requestFrame }
}

afterEach(() => {
  vi.unstubAllGlobals()
  Object.defineProperty(window, 'devicePixelRatio', {
    configurable: true,
    value: originalDevicePixelRatio,
  })
})

describe('DigitalRain', () => {
  it('renders as a decorative, screen-reader-hidden canvas', () => {
    setupCanvasEnvironment()

    const { container } = render(<DigitalRain />)
    const canvas = container.querySelector('canvas')

    expect(canvas).toHaveAttribute('aria-hidden', 'true')
    expect(canvas).toHaveClass('digital-rain-canvas')
  })

  it('does not start its animation when reduced motion is enabled', () => {
    const { requestFrame, context } = setupCanvasEnvironment(true)

    render(<DigitalRain />)

    expect(requestFrame).not.toHaveBeenCalled()
    expect(context.clearRect).toHaveBeenCalled()
  })

  it('renders frames and cancels animation work and listeners on unmount', () => {
    const { callbacks, cancelFrame, context, mediaQuery, requestFrame } =
      setupCanvasEnvironment()
    const removeWindowListener = vi.spyOn(window, 'removeEventListener')
    const removeDocumentListener = vi.spyOn(document, 'removeEventListener')
    const { unmount } = render(<DigitalRain />)
    const firstFrame = callbacks.values().next().value as FrameRequestCallback | undefined

    expect(requestFrame).toHaveBeenCalledTimes(1)
    firstFrame?.(1000)
    expect(context.fillText).toHaveBeenCalled()

    unmount()

    expect(cancelFrame).toHaveBeenCalled()
    expect(removeWindowListener).toHaveBeenCalledWith('resize', expect.any(Function))
    expect(removeDocumentListener).toHaveBeenCalledWith(
      'visibilitychange',
      expect.any(Function),
    )
    expect(mediaQuery.removeEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    )
  })

  it('occasionally renders a BOUHDIDA pattern in a character stream', () => {
    const { callbacks, fillText } = setupCanvasEnvironment()
    const randomValues = [0.8, 0.5, 0.5, 0.8, 0]
    vi.spyOn(Math, 'random').mockImplementation(() => randomValues.shift() ?? 0.5)

    const { unmount } = render(<DigitalRain density={0.01} />)
    const firstFrame = callbacks.values().next().value as FrameRequestCallback | undefined
    firstFrame?.(1000)

    expect(fillText.mock.calls.map(([character]) => character).join('')).toContain(
      'BOUHDIDA',
    )
    unmount()
  })

  it('resizes its backing canvas for viewport changes and device pixel ratio', () => {
    const { context } = setupCanvasEnvironment()
    let bounds = { width: 800, height: 600 }
    vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 0, bounds.width, bounds.height),
    )
    Object.defineProperty(window, 'devicePixelRatio', {
      configurable: true,
      value: 2,
    })

    const { container } = render(<DigitalRain />)
    const canvas = container.querySelector('canvas')

    expect(canvas).toHaveProperty('width', 1600)
    expect(canvas).toHaveProperty('height', 1200)

    bounds = { width: 1024, height: 768 }
    window.dispatchEvent(new Event('resize'))

    expect(canvas).toHaveProperty('width', 2048)
    expect(canvas).toHaveProperty('height', 1536)
    expect(context.setTransform).toHaveBeenLastCalledWith(2, 0, 0, 2, 0, 0)
  })
})
