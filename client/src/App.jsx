import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import AllItems from './pages/AllItems'
import CreateItem from './pages/CreateItem'
import EditItem from './pages/EditItem'
import './App.css'

function Nav() {
  const loc = useLocation()
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">🪣 BOLT BUCKET</Link>
      <div className="nav-links">
        <Link to="/" className={loc.pathname === '/' ? 'nav-link active' : 'nav-link'}>My Buckets</Link>
        <Link to="/create" className={loc.pathname === '/create' ? 'nav-link active' : 'nav-link'}>Build New</Link>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<AllItems />} />
          <Route path="/create" element={<CreateItem />} />
          <Route path="/edit/:id" element={<EditItem />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
