import { useState } from 'react'
import PropTypes from 'prop-types'
import { NavLink, Link } from 'react-router-dom'

export default function Navbar({ title, about, mode, toggleMode }) {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-logo">T</span>
          {title}
        </Link>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>{about}</NavLink>
          <label className="theme-switch">
            <input type="checkbox" checked={mode === 'dark'} onChange={toggleMode} />
            <span className="slider" />
            <span>{mode === 'dark' ? 'Dark' : 'Light'} mode</span>
          </label>
        </nav>
      </div>
    </header>
  )
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  about: PropTypes.string.isRequired,
  mode: PropTypes.oneOf(['light', 'dark']).isRequired,
  toggleMode: PropTypes.func.isRequired,
}
