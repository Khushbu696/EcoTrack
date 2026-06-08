import { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
      {/* Logo */}
      <NavLink to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
        <span className="logo-icon">🌿</span>
        <span className="logo-text">Eco<span>Track</span></span>
      </NavLink>

      {/* Desktop Nav Links */}
      <ul className="navbar-links">
        <li><a href="#features" className="nav-link">Features</a></li>
        <li><a href="#about" className="nav-link">About</a></li>
        <li><a href="#community" className="nav-link">Community</a></li>
      </ul>

      {/* CTA Buttons */}
      <div className="navbar-actions">
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => navigate('/login')}
          id="nav-login-btn"
        >
          Sign In
        </button>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => navigate('/register')}
          id="nav-register-btn"
        >
          Get Started
        </button>
      </div>

      {/* Mobile Hamburger */}
      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        id="hamburger-btn"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">
          <ul>
            <li><a href="#features" onClick={() => setMenuOpen(false)}>Features</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#community" onClick={() => setMenuOpen(false)}>Community</a></li>
          </ul>
          <div className="mobile-menu-actions">
            <button className="btn btn-secondary w-full" onClick={() => { navigate('/login'); setMenuOpen(false) }}>
              Sign In
            </button>
            <button className="btn btn-primary w-full" onClick={() => { navigate('/register'); setMenuOpen(false) }}>
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
