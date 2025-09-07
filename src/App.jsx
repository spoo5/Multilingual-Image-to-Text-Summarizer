import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Result from './pages/Result'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-black dark:text-gray-100">
      <header className="border-b border-gray-200 dark:border-gray-800">
        <nav className="container flex items-center justify-between py-3">
          <NavLink to="/" className="text-lg font-semibold">Image→Text Summarizer</NavLink>
          <div className="flex items-center gap-2">
            <NavLink to="/" className="btn btn-ghost">Home</NavLink>
            <NavLink to="/result" className="btn btn-ghost">Result</NavLink>
          </div>
        </nav>
      </header>
      <main className="container py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </main>
      <footer className="container py-10 text-center opacity-70">
        <p>© {new Date().getFullYear()} Multilingual Image‑to‑Text</p>
      </footer>
    </div>
  )
}
