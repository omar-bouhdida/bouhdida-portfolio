import { describe, expect, it } from 'vitest'
import { isSafeExternalUrl } from './safeUrl'

describe('isSafeExternalUrl', () => {
  it('allows HTTPS, mailto, and normalized international telephone links', () => {
    expect(isSafeExternalUrl('https://example.com/profile')).toBe(true)
    expect(isSafeExternalUrl('mailto:omar@example.com')).toBe(true)
    expect(isSafeExternalUrl('tel:+21626762951')).toBe(true)
  })

  it('rejects unsupported, malformed, and empty URLs', () => {
    expect(isSafeExternalUrl('http://example.com')).toBe(false)
    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeExternalUrl('mailto:')).toBe(false)
    expect(isSafeExternalUrl('tel:21626762951')).toBe(false)
    expect(isSafeExternalUrl('tel:+0123')).toBe(false)
    expect(isSafeExternalUrl('not a URL')).toBe(false)
  })
})
