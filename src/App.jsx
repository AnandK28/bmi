import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import BmiForm from './pages/BmiForm';
import Result from './pages/Result';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <div className="app-container">
          <header className="app-header">
            <p className="app-eyebrow">Ex.06 · React Router</p>
            <h1 className="app-title">BMI Calculator</h1>
          </header>

          <nav className="nav-bar" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
            >
              Home
            </NavLink>
            <NavLink
              to="/bmi"
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
            >
              Calculator
            </NavLink>
          </nav>

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/bmi" element={<BmiForm />} />
              <Route path="/result" element={<Result />} />
            </Routes>
          </main>
        </div>

        <footer className="app-footer">Anand K 212224040022</footer>
      </div>
    </BrowserRouter>
  );
}
