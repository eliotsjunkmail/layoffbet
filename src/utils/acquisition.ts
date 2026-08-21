// First-touch acquisition: where a visitor came from the very first time they hit the site.
// document.referrer and UTM query params are only meaningful on the first page load, so we
// capture them once and stash them in localStorage. When the visitor later becomes a user
// (anonymous at the gate, or registered), we send this along so the server can store "how they
// first found the website" and their landing URL.

const KEY = 'lb-acquisition'

export interface Acquisition {
  referrer: string
  landingUrl: string
  utmSource: string | null
  utmMedium: string | null
  utmCampaign: string | null
  capturedAt: string
}

// Capture once (first-touch). Safe to call on every load — it no-ops if already captured.
export const captureAcquisitionOnce = (): void => {
  if (typeof window === 'undefined') return
  try {
    if (localStorage.getItem(KEY)) return
    const params = new URLSearchParams(window.location.search)
    const acq: Acquisition = {
      referrer: document.referrer || '',
      landingUrl: window.location.pathname + window.location.search,
      utmSource: params.get('utm_source'),
      utmMedium: params.get('utm_medium'),
      utmCampaign: params.get('utm_campaign'),
      capturedAt: new Date().toISOString(),
    }
    localStorage.setItem(KEY, JSON.stringify(acq))
  } catch {
    /* localStorage unavailable (private mode) — acquisition tracking is non-critical */
  }
}

export const getAcquisition = (): Acquisition | null => {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Acquisition) : null
  } catch {
    return null
  }
}
