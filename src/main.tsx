import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'
import { captureAcquisitionOnce } from './utils/acquisition'
import { initGA } from './utils/ga'

// Capture first-touch acquisition (referrer / landing URL / UTM) before anything navigates —
// document.referrer is only reliable on the very first load.
captureAcquisitionOnce()

// Load Google Analytics (no-op unless VITE_GA_MEASUREMENT_ID is set).
initGA()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
