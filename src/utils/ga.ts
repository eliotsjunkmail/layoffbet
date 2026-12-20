// Google Analytics 4 (gtag.js) instrumentation.
//
// The Measurement ID resolves in this order:
//   1. VITE_GA_MEASUREMENT_ID build-time env var (overrides everything), else
//   2. the production default below (only in production builds), else
//   3. nothing — in which case every function here is a silent no-op.
//
// So analytics is ON by default in production and OFF in local dev (to avoid polluting the
// property), and a Measurement ID is a public client-side identifier, not a secret.
// Override or disable per-environment with VITE_GA_MEASUREMENT_ID.

const DEFAULT_PROD_GA_ID = 'G-72BWYYDKWV'

const GA_ID =
  (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() ||
  (import.meta.env.PROD ? DEFAULT_PROD_GA_ID : undefined)

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

let started = false

export const gaEnabled = (): boolean => !!GA_ID

// Inject gtag.js once. Safe to call on every load — it no-ops without an ID or if already done.
export const initGA = (): void => {
  if (!GA_ID || started || typeof window === 'undefined' || typeof document === 'undefined') return
  started = true
  try {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
    document.head.appendChild(script)

    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    // This is a single-page app, so suppress gtag's automatic page_view and send our own on
    // each client-side route change (see gaPageview).
    window.gtag('config', GA_ID, { send_page_view: false })
  } catch {
    /* analytics is non-critical — never let it break the app */
  }
}

// A client-side navigation / page view.
export const gaPageview = (path: string): void => {
  if (!GA_ID || typeof window === 'undefined' || typeof window.gtag !== 'function') return
  try {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_location: window.location.href,
      page_title: typeof document !== 'undefined' ? document.title : undefined,
    })
  } catch {
    /* ignore */
  }
}

// A custom event (e.g. gaEvent('sign_up', { method: 'anonymous' })).
export const gaEvent = (name: string, params: Record<string, unknown> = {}): void => {
  if (!GA_ID || typeof window === 'undefined' || typeof window.gtag !== 'function') return
  try {
    window.gtag('event', name, params)
  } catch {
    /* ignore */
  }
}
