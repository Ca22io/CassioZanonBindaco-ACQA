import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TarefasProvider } from './context/TarefasContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TarefasProvider>
      <App />
    </TarefasProvider>
  </StrictMode>,
)
