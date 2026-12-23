import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const container = document.getElementById('root')
const page = <StrictMode><App /></StrictMode>
if (container.hasChildNodes()) {
  hydrateRoot(container, page)
} else {
  createRoot(container).render(page)
}
