import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './containers/menu/AppBar'
import Home from './containers/home/Home'
import Kittens from './containers/kitties/Kittens'
import Therapy from './containers/ronromterapia/Therapy'
import Club from './containers/club/Club'
import About from './containers/about/About'

function App() {
  
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gatinhos" element={<Kittens />} />
        <Route path="/ronromterapia" element={<Therapy />} />
        <Route path="/clube" element={<Club />} />
        <Route path="/sobre" element={<About />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
