
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import Home from "./pages/home";
import Favoritos from "./pages/favorites";
import { FavoritesProvider } from "./context/FavoritesContext";

function App() {

  return (

    <FavoritesProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/favorites" element={<Favoritos />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>

    
  )
}

export default App
 