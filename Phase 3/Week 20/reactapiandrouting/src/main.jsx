import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
// import '../../Resources/apple-responsive-replica-html-css-mar-2020/css/bootstrap.css'
// import '../../Resources/apple-responsive-replica-html-css-mar-2020/css/styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
