import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'


export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg ${props.mode} ? bg-${props.mode}`}>
      <div className="container-fluid">
        <Link className={`navbar-brand ${props.mode === 'light' ? 'text-dark' : 'text-light'}`} to="/">{props.title}</Link>
        <div className=" navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className={`nav-link active ${props.mode === 'light' ? 'text-dark' : 'text-light'}`} aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${props.mode === 'light' ? 'text-dark' : 'text-light'}`} to="/about">{props.about}</Link>
            </li>
          </ul>
          <div className="form-check form-switch">
            <input className="form-check-input" onClick={props.toggleMode} type="checkbox" role="switch" id="switchCheckDefault"/>
              <label className={`form-check-label ${props.mode === 'light' ? 'text-dark' : 'text-light'}`} htmlFor="switchCheckDefault">Enable DarkMode</label>
          </div>
        </div>
      </div>
    </nav>
  )
}
Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  about: PropTypes.string.isRequired
}