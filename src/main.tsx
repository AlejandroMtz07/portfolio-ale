import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppController } from './Controllers/AppController'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppController />
  </StrictMode>,
)
