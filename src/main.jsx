import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LucideProvider } from 'lucide-react'
import '@/styles/globals.css'
import App from '@/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LucideProvider absoluteStrokeWidth strokeWidth={1.8}>
      <App />
    </LucideProvider>
  </StrictMode>,
)
