import { useEffect, useRef } from 'react'

const defaultCharacterSet =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789abcdef{}[]<>/\\$#@!%&;:+=-_,.:;|~^*()░▒▓'
const bouhdidaPattern = 'BOUHDIDA'
const frameInterval = 1000 / 30

export type DigitalRainProps = {
  characterSet?: string
  speed?: number
  opacity?: number
  density?: number
  color?: string
  brightColor?: string
}

export function DigitalRain({
  characterSet = defaultCharacterSet,
  speed = 0.48,
  opacity = 0.24,
  density = 0.82,
  color = '#65E6A5',
  brightColor = '#A5FFB8',
}: DigitalRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvasElement = canvasRef.current
    if (!canvasElement) return
    const contextElement = canvasElement.getContext('2d')
    if (!contextElement) return

    const canvas: HTMLCanvasElement = canvasElement
    const context: CanvasRenderingContext2D = contextElement

    const characters = Array.from(characterSet)
    if (characters.length === 0) return

    const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const safeOpacity = Math.max(0, Math.min(opacity, 1))
    const safeDensity = Math.max(0, Math.min(density, 1))
    const safeSpeed = Math.max(0.05, speed)
    let width = 0
    let height = 0
    let fontSize = 14
    let columnCount = 0
    let columnSpacing = fontSize
    let rowCount = 0
    let dropPositions = new Float32Array(0)
    let dropSpeeds = new Float32Array(0)
    let dropLengths = new Uint8Array(0)
    let dropOpacities = new Float32Array(0)
    let patternedStreams = new Uint8Array(0)
    let animationFrame: number | null = null
    let isRunning = false
    let lastFrameTime = -frameInterval

    function resizeCanvas() {
      const bounds = canvas.getBoundingClientRect()
      width = Math.max(1, bounds.width || window.innerWidth)
      height = Math.max(1, bounds.height || window.innerHeight)
      const pixelRatio = Math.min(Math.max(window.devicePixelRatio || 1, 1), 2)

      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.clearRect(0, 0, width, height)

      fontSize = window.innerWidth <= 600 ? 12 : 14
      context.font = `${fontSize}px monospace`
      context.textBaseline = 'top'
      rowCount = Math.ceil(height / fontSize)

      const densityFactor =
        window.innerWidth <= 600 ? Math.min(safeDensity, 0.42) : safeDensity
      columnCount =
        safeDensity === 0
          ? 0
          : Math.max(1, Math.floor((width / fontSize) * densityFactor))
      columnSpacing = columnCount > 0 ? width / columnCount : fontSize
      dropPositions = new Float32Array(columnCount)
      dropSpeeds = new Float32Array(columnCount)
      dropLengths = new Uint8Array(columnCount)
      dropOpacities = new Float32Array(columnCount)
      patternedStreams = new Uint8Array(columnCount)

      for (let column = 0; column < columnCount; column += 1) {
        dropPositions[column] = Math.random() * rowCount
        dropSpeeds[column] = safeSpeed * (0.25 + Math.random() * 1.8)
        dropLengths[column] = 6 + Math.floor(Math.random() * 27)
        dropOpacities[column] = 0.35 + Math.random() * 0.65
        patternedStreams[column] =
          dropLengths[column] >= bouhdidaPattern.length && Math.random() < 0.045 ? 1 : 0
      }
    }

    function stopAnimation() {
      isRunning = false
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame)
        animationFrame = null
      }
    }

    function renderFrame(timestamp: number) {
      if (!isRunning) return

      if (timestamp - lastFrameTime >= frameInterval) {
        context.globalCompositeOperation = 'destination-out'
        context.globalAlpha = 0.1
        context.fillStyle = '#000000'
        context.fillRect(0, 0, width, height)
        context.globalCompositeOperation = 'source-over'
        context.shadowColor = brightColor

        for (let column = 0; column < columnCount; column += 1) {
          const x = column * columnSpacing
          const y = dropPositions[column] * fontSize
          const trailLength = dropLengths[column]

          for (let trailIndex = trailLength - 1; trailIndex >= 0; trailIndex -= 1) {
            const trailY = y - trailIndex * fontSize
            if (trailY < -fontSize || trailY > height) continue

            let character = characters[Math.floor(Math.random() * characters.length)]
            if (patternedStreams[column] === 1) {
              const patternPosition = trailLength - 1 - trailIndex
              const patternStart = Math.floor((trailLength - bouhdidaPattern.length) / 2)
              const patternIndex = patternPosition - patternStart
              if (patternIndex >= 0 && patternIndex < bouhdidaPattern.length) {
                character = bouhdidaPattern[patternIndex]
              }
            }
            if (trailIndex === 0) {
              context.fillStyle = brightColor
              context.shadowBlur = 4
              context.globalAlpha = Math.min(
                1,
                safeOpacity * (1.15 + dropOpacities[column] * 1.25),
              )
            } else {
              context.fillStyle = color
              context.shadowBlur = 0
              const trailFade = 1 - trailIndex / trailLength
              context.globalAlpha =
                safeOpacity * dropOpacities[column] * trailFade * trailFade * 0.9
            }
            context.fillText(character, x, trailY)
          }

          dropPositions[column] += dropSpeeds[column]
          if (dropPositions[column] > rowCount + dropLengths[column]) {
            dropPositions[column] = -Math.random() * dropLengths[column]
            dropSpeeds[column] = safeSpeed * (0.25 + Math.random() * 1.8)
            dropLengths[column] = 6 + Math.floor(Math.random() * 27)
            dropOpacities[column] = 0.35 + Math.random() * 0.65
            patternedStreams[column] =
              dropLengths[column] >= bouhdidaPattern.length && Math.random() < 0.045
                ? 1
                : 0
          }
        }

        context.shadowBlur = 0
        context.globalAlpha = 1
        lastFrameTime = timestamp
      }

      animationFrame = window.requestAnimationFrame(renderFrame)
    }

    function startAnimation() {
      if (isRunning || columnCount === 0 || safeOpacity === 0) return
      isRunning = true
      animationFrame = window.requestAnimationFrame(renderFrame)
    }

    function syncAnimationState() {
      if (
        document.visibilityState !== 'visible' ||
        reducedMotionQuery?.matches ||
        safeOpacity === 0 ||
        columnCount === 0
      ) {
        stopAnimation()
        if (reducedMotionQuery?.matches || safeOpacity === 0) {
          context.clearRect(0, 0, width, height)
        }
        return
      }

      startAnimation()
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    document.addEventListener('visibilitychange', syncAnimationState)
    reducedMotionQuery?.addEventListener('change', syncAnimationState)
    syncAnimationState()

    return () => {
      stopAnimation()
      window.removeEventListener('resize', resizeCanvas)
      document.removeEventListener('visibilitychange', syncAnimationState)
      reducedMotionQuery?.removeEventListener('change', syncAnimationState)
    }
  }, [brightColor, characterSet, color, density, opacity, speed])

  return <canvas ref={canvasRef} className="digital-rain-canvas" aria-hidden="true" />
}
