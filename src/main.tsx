import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'
import { AuthProvider } from './components/context/AuthContext'
import { CartProvider } from './components/context/CartContext'
import { AlertProvider } from './components/alerts/AlertContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <AlertProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AlertProvider>
    </AuthProvider>
  </StrictMode>,
)
