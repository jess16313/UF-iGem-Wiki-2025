import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home  from './pages/home.jsx';
import './fonts/aharoni-bold.ttf';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
      <Routes>
          <Route path="/" element={<App/>} />
          <Route path="/home" element={<Home/>} />
      </Routes>
  </BrowserRouter>
)
