import './App.css'
import { useState, useRef } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import TextForm from './components/TextForm.jsx'
import About from './components/About.jsx'
import Alert from './components/Alert.jsx'

function App() {
  const [mode, setMode] = useState('light')
  const [alert, setAlert] = useState(null)
  const timerRef = useRef(null)

  const showAlert = (message, messagetype) => {
    setAlert({ msg: message, type: messagetype })
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setAlert(null), 2000)
  }

  const toggleMode = () => {
    const next = mode === 'light' ? 'dark' : 'light'
    setMode(next)
    showAlert(`${next === 'dark' ? 'Dark' : 'Light'} mode enabled`, 'success')
  }

  return (
    <Router>
      <div className={`app ${mode}`}>
        <Navbar title="TextUtils" about="About" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />
        <main className="page">
          <Routes>
            <Route path="/about" element={<About />} />
            <Route
              path="/"
              element={<TextForm showAlert={showAlert} heading="Enter the text to analyze" />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
