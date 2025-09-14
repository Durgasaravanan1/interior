import './index.css';
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { StrictMode } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'; // CSS
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // JS including Popper

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
