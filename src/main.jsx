import { createRoot } from 'react-dom/client'
import '@fontsource-variable/albert-sans/wght.css'
import './styles/site.css'
import { Router } from 'wouter'
import App from './App.jsx'
import { base } from './data/site.js'

createRoot(document.getElementById('root')).render(<Router base={base.slice(0, -1)}><App /></Router>)
