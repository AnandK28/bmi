# Ex06 BMI Calculator
## Date: 07-12-2026
## Name : Anand K
## Reg No : 212224040022

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project
- Create a new React app using Vite (`npm create vite@latest ex06-bmi-calculator -- --template react`).
- Install React Router:
  ```bash
  npm install react-router-dom
  ```

### STEP 2: Set Up Routing
Create routing structure with `react-router-dom`:
- Home route (`/`) – Intro, BMI formula, and reference category table
- BMI Calculator route (`/bmi`) – Interactive form for height (`cm` / `m`) and weight (`kg`)
- Result route (`/result`) – Displays calculated BMI and health status badge

### STEP 3: Design the BMI Form Page
- Create a form to accept Height (in `cm` or `m`) and Weight (in `kg`).
- On form submit, navigate to `/result` with entered values via URL query parameters.

### STEP 4: Handle Input Validation
- Check if height and weight are valid positive numbers within realistic bounds.
- Show inline error messages for invalid inputs.

### STEP 5: Perform BMI Calculation
- Extract `height`, `unit`, and `weight` from the URL query parameters (`useSearchParams`).
- Convert height from `cm` to `m` if needed (`height / 100`).
- Apply the BMI formula:
  `BMI = weight (kg) / (height (m) * height (m))`

### STEP 6: Display Result
- Show the calculated BMI rounded to one decimal place.
- Show health category based on BMI range:
  - Below `18.5`: Underweight
  - `18.5 – 24.9`: Normal
  - `25.0 – 29.9`: Overweight
  - `30.0` and above: Obese

### STEP 7: Navigation Options
- Provide a button to go back to `/bmi` to calculate again.

### STEP 8: Styling
- Style with clean, minimalistic, muted CSS (`src/App.css`, `src/index.css`) and include the footer (`Anand K 212224040022`).

## WORKING PRINCIPLE
1. `BrowserRouter` wraps the application in `src/App.jsx` and maps `/`, `/bmi`, and `/result` to `Home`, `BmiForm`, and `Result`.
2. In `BmiForm`, React `useState` tracks `height`, `unit`, `weight`, and `error`. On submission, inputs are validated and passed to `/result` via `useNavigate()` query parameters.
3. In `Result`, `useSearchParams()` reads the query parameters, normalizes height to meters, computes `weight / (heightInMeters ** 2)`, maps the score to a WHO BMI category, and renders the result card.

## PROGRAM

### `src/App.jsx`
```jsx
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
```

### `src/pages/Home.jsx`
```jsx
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="card">
      <h2 className="card-heading">Body Mass Index (BMI)</h2>
      <p className="card-text">
        Body Mass Index is a simple screening measure derived from a person&apos;s weight and
        height using the formula <strong>BMI = weight (kg) / height (m)²</strong>.
      </p>

      <table className="bmi-table" aria-label="BMI categories">
        <thead>
          <tr>
            <th>BMI Range</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Below 18.5</td>
            <td>Underweight</td>
          </tr>
          <tr>
            <td>18.5 – 24.9</td>
            <td>Normal</td>
          </tr>
          <tr>
            <td>25.0 – 29.9</td>
            <td>Overweight</td>
          </tr>
          <tr>
            <td>30.0 and above</td>
            <td>Obese</td>
          </tr>
        </tbody>
      </table>

      <Link to="/bmi" className="btn btn--primary">
        Open BMI Calculator
      </Link>
    </section>
  );
}
```

### `src/pages/BmiForm.jsx`
```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BmiForm() {
  const [height, setHeight] = useState('');
  const [unit, setUnit] = useState('cm');
  const [weight, setWeight] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (Number.isNaN(h) || h <= 0) {
      setError('Please enter a valid positive height.');
      return;
    }

    if (Number.isNaN(w) || w <= 0) {
      setError('Please enter a valid positive weight.');
      return;
    }

    const heightInMeters = unit === 'cm' ? h / 100 : h;
    if (heightInMeters < 0.4 || heightInMeters > 2.8) {
      setError('Please enter a realistic height (40–280 cm or 0.4–2.8 m).');
      return;
    }

    if (w < 10 || w > 500) {
      setError('Please enter a realistic weight (10–500 kg).');
      return;
    }

    setError('');
    navigate(`/result?height=${encodeURIComponent(h)}&unit=${unit}&weight=${encodeURIComponent(w)}`);
  };

  return (
    <section className="card">
      <h2 className="card-heading">Enter Measurements</h2>
      <p className="card-text">Provide your height and weight to calculate your BMI.</p>

      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="height-input" className="form-label">
            Height
          </label>
          <div className="input-row">
            <input
              id="height-input"
              type="number"
              step="any"
              min="0"
              placeholder={unit === 'cm' ? 'e.g. 172' : 'e.g. 1.72'}
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="form-input"
              required
            />
            <select
              aria-label="Height unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="form-select"
            >
              <option value="cm">cm</option>
              <option value="m">m</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="weight-input" className="form-label">
            Weight (kg)
          </label>
          <input
            id="weight-input"
            type="number"
            step="any"
            min="0"
            placeholder="e.g. 68"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <button type="submit" className="btn btn--primary">
          Calculate BMI
        </button>
      </form>
    </section>
  );
}
```

### `src/pages/Result.jsx`
```jsx
import { Link, useSearchParams } from 'react-router-dom';

function getBmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', modifier: 'underweight' };
  if (bmi < 25) return { label: 'Normal', modifier: 'normal' };
  if (bmi < 30) return { label: 'Overweight', modifier: 'overweight' };
  return { label: 'Obese', modifier: 'obese' };
}

export default function Result() {
  const [searchParams] = useSearchParams();
  const rawHeight = parseFloat(searchParams.get('height'));
  const rawWeight = parseFloat(searchParams.get('weight'));
  const unit = searchParams.get('unit') === 'm' ? 'm' : 'cm';

  const isValid =
    Number.isFinite(rawHeight) &&
    rawHeight > 0 &&
    Number.isFinite(rawWeight) &&
    rawWeight > 0;

  if (!isValid) {
    return (
      <section className="card">
        <h2 className="card-heading">No Result Available</h2>
        <p className="card-text">
          Please enter valid height and weight values on the calculator page first.
        </p>
        <Link to="/bmi" className="btn btn--primary">
          Go to Calculator
        </Link>
      </section>
    );
  }

  const heightInMeters = unit === 'cm' ? rawHeight / 100 : rawHeight;
  const bmi = rawWeight / (heightInMeters * heightInMeters);
  const category = getBmiCategory(bmi);

  return (
    <section className="card">
      <div className="result-box">
        <p className="result-label">Your BMI</p>
        <p className="result-value">{bmi.toFixed(1)}</p>
        <span className={`status-badge status-badge--${category.modifier}`}>
          {category.label}
        </span>
      </div>

      <p className="result-meta">
        Calculated from height <strong>{rawHeight} {unit}</strong> and weight{' '}
        <strong>{rawWeight} kg</strong>.
      </p>

      <Link to="/bmi" className="btn btn--secondary">
        Calculate Again
      </Link>
    </section>
  );
}
```

### `src/App.css`
```css
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 1rem 1.5rem;
}

.app-container {
  width: 100%;
  max-width: 440px;
}

.app-header {
  text-align: center;
  margin-bottom: 1.25rem;
}

.app-eyebrow {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6b706b;
  margin-bottom: 0.25rem;
}

.app-title {
  font-size: 1.35rem;
  font-weight: 500;
  color: #2c2e2c;
}

.nav-bar {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.nav-link {
  text-decoration: none;
  font-size: 0.85rem;
  color: #6b706b;
  padding: 0.4rem 0.85rem;
  border-radius: 8px;
  border: 1px solid transparent;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.nav-link:hover {
  background-color: #ebe9e1;
  color: #2c2e2c;
}

.nav-link--active {
  background-color: #faf9f6;
  border-color: #e2e0d8;
  color: #2c2e2c;
  font-weight: 500;
}

.card {
  background-color: #faf9f6;
  border: 1px solid #e2e0d8;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 8px 24px rgba(44, 46, 44, 0.04);
}

.card-heading {
  font-size: 1.05rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: #2c2e2c;
}

.card-text {
  font-size: 0.9rem;
  line-height: 1.55;
  color: #555955;
  margin-bottom: 1.15rem;
}

.bmi-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
  margin-bottom: 1.25rem;
}

.bmi-table th,
.bmi-table td {
  text-align: left;
  padding: 0.5rem 0.4rem;
  border-bottom: 1px solid #e7e5dd;
}

.bmi-table th {
  color: #6b706b;
  font-weight: 500;
}

.form-group {
  margin-bottom: 1rem;
}

.form-label {
  display: block;
  font-size: 0.85rem;
  font-weight: 500;
  color: #3d403d;
  margin-bottom: 0.4rem;
}

.input-row {
  display: flex;
  gap: 0.5rem;
}

.form-input,
.form-select {
  width: 100%;
  padding: 0.65rem 0.75rem;
  font-size: 0.95rem;
  color: #2c2e2c;
  background-color: #ffffff;
  border: 1px solid #d8d5cc;
  border-radius: 10px;
  outline: none;
  transition: border-color 0.15s ease;
}

.form-input:focus,
.form-select:focus {
  border-color: #5c6f68;
}

.form-select {
  width: 92px;
  flex-shrink: 0;
}

.form-error {
  background-color: #f3e8e6;
  border: 1px solid #dfc5c0;
  color: #78423a;
  font-size: 0.85rem;
  padding: 0.6rem 0.75rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0.7rem 1rem;
  font-size: 0.95rem;
  font-weight: 500;
  border-radius: 10px;
  border: 1px solid transparent;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.15s ease;
}

.btn--primary {
  background-color: #5c6f68;
  color: #ffffff;
}

.btn--primary:hover {
  background-color: #4a5a54;
}

.btn--secondary {
  background-color: #ebe9e1;
  border-color: #e2e0d8;
  color: #2c2e2c;
}

.btn--secondary:hover {
  background-color: #e0ddd3;
}

.result-box {
  text-align: center;
  padding: 1.25rem 1rem;
  background-color: #f0eee6;
  border: 1px solid #e2e0d8;
  border-radius: 12px;
  margin-bottom: 1.15rem;
}

.result-label {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #6b706b;
}

.result-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 2.35rem;
  font-weight: 600;
  color: #2c2e2c;
  margin: 0.25rem 0 0.6rem;
}

.status-badge {
  display: inline-block;
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 500;
}

.status-badge--underweight {
  background-color: #e3e8ec;
  color: #415566;
}

.status-badge--normal {
  background-color: #dfe8e2;
  color: #365242;
}

.status-badge--overweight {
  background-color: #efe7d6;
  color: #6c572b;
}

.status-badge--obese {
  background-color: #efe0dd;
  color: #754038;
}

.result-meta {
  font-size: 0.85rem;
  color: #555955;
  text-align: center;
  margin-bottom: 1.25rem;
}

.app-footer {
  margin-top: 2rem;
  font-size: 0.85rem;
  color: #6b706b;
  letter-spacing: 0.02em;
  text-align: center;
}
```

## OUTPUT 
![alt text](image.png)
## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation using React state, routing, and event handling, and displays the BMI value along with the corresponding health category.
