import { createRoot } from 'react-dom/client'
import '@fontsource-variable/albert-sans/wght.css'
import './styles/site.css'
import { Router } from 'wouter'
import App from './App.tsx'
import { base } from './data/site.ts'

createRoot(document.getElementById('root')!).render(<Router base={base.slice(0, -1)}><App /></Router>)
