import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './features/theme/ThemeContext.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import { AppProviders } from './app/providers.jsx'
import { ErrorBoundary } from './shared/components/ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <AppProviders>
        <App />
      </AppProviders>
    </ErrorBoundary>
  </StrictMode>,
)
