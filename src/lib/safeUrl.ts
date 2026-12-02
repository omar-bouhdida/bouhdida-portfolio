export function isSafeExternalUrl(href: string): boolean {
  try {
    const url = new URL(href)
    return (
      (url.protocol === 'https:' && Boolean(url.hostname)) ||
      (url.protocol === 'mailto:' && Boolean(url.pathname)) ||
      (url.protocol === 'tel:' && /^\+[1-9]\d{1,14}$/.test(url.pathname))
    )
  } catch {
    return false
  }
}
