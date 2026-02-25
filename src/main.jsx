import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ScrollHero from "./ScrollHero.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ScrollHero />
  </StrictMode>,
)
