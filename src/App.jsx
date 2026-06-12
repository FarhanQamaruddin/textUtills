import './App.css'
import Navbar from './components/Navbar.jsx'
import TextForm from './components/TextForm.jsx'
import About from './components/About.jsx'
import Alert from './components/Alert.jsx'
import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom' 

// import About from './components/About.jsx'

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, messagetype) => {
    setAlert({ 
      msg: message,
      type: messagetype
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark')
      document.body.style.backgroundColor = '#2f3133'
      showAlert("Dark mode has been Enabled", "success")
    } else {
      setMode('light')
      document.body.style.backgroundColor = 'white'
      showAlert("Light mode has been Enabled", "success")
    }
  }
  return (
    <>
    <Router>

      <Navbar title="TextUtils" about="TextUtils about" mode={mode} toggleMode={toggleMode}/>
      <Alert alert={alert}/>
      <div className="container my-3">
        <Routes>
          <Route exact path="/about"
            element={<About mode={mode}/>}/>
          
           <Route exact path="/"
            element = {<TextForm showAlert={showAlert} heading="Enter the text to analyze" mode={mode}/>}/>
        </Routes>
        
      </div>
    </Router>
    </>
  )
}

export default App