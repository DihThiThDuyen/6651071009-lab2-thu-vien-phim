import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CompareProvider } from './compare/CompareContext'
import { LanguageProvider } from './i18n/LanguageContext'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <CompareProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CompareProvider>
    </LanguageProvider>
  </StrictMode>,
)
