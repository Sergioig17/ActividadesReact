import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import ListaCompra from './ListaCompra/ListaCompra'
import App from './App'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App></App>

  </StrictMode> 
)
