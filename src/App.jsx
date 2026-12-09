import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Meals from './pages/Meals.jsx'
import MealDetail from './pages/MealDetail.jsx'
import Favorites from './pages/Favorites.jsx'
import Certificates from './pages/Certificates.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/receitas" element={<Meals />} />
          <Route path="/receita/:id" element={<MealDetail />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/certificados" element={<Certificates />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
