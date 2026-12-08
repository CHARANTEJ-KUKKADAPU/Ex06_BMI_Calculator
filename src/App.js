import React from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import BmiForm from './pages/BmiForm';
import Result from './pages/Result';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand">
          <span className="app-tag">EX.06</span>
          <span className="brand-title">BMI Calculator</span>
        </div>
        <nav className="nav-links" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/bmi"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Calculator
          </NavLink>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bmi" element={<BmiForm />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <span>KUKKADAPU CHARAN TEJ</span>
        <span className="footer-sep">|</span>
        <span>212224040167</span>
      </footer>
    </div>
  );
}

export default App;
