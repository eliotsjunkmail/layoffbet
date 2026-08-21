import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'
import { captureAcquisitionOnce } from './utils/acquisition'

// Capture first-touch acquisition (referrer / landing URL / UTM) before anything navigates —
// document.referrer is only reliable on the very first load.
captureAcquisitionOnce()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
