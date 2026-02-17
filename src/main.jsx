import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router";
import App from './App.jsx'
import Characters from './pages/Characters.jsx'
import Locations from './pages/Locations.jsx'
import Episodes from './pages/Episodes.jsx'
import Navbar from './components/Navbar.jsx';
import LocationPage from './pages/LocationPage.jsx';
import CharacterPage from './pages/CharacterPage.jsx';
import EpisodePage from './pages/EpisodePage.jsx';
import Footer from './components/Footer.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <BrowserRouter>
    <div className='app'>
      <Navbar />
      <main className='content'>
        <Routes>
        <Route path="/" element={<App />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/characters/:id" element={<CharacterPage />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/locations/:id" element={<LocationPage />} />
        <Route path="/episodes" element={<Episodes />} />
        <Route path="/episodes/:id" element={<EpisodePage />} />
      </Routes>
      </main>
      
      <Footer />
    </div>
    
    </BrowserRouter>

  </StrictMode>,
)
