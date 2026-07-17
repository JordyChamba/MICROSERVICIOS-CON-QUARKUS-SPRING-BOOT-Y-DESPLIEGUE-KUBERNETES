import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AuthorsPage from './pages/AuthorsPage'
import BooksPage from './pages/BooksPage'
import CustomersPage from './pages/CustomersPage'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/authors" element={<AuthorsPage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/customers" element={<CustomersPage />} />
      </Routes>
    </div>
  )
}

export default App
