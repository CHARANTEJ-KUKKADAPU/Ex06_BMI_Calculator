# Ex06 BMI Calculator
## Date: 08-04-2026
## Name : KUKKADAPU CHARAN TEJ
## Reg No : 212224040167

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (Underweight, Normal, Overweight, Obese).

## WORKING PRINCIPLE
The application is structured as a single-page React app using `react-router-dom` for client-side navigation across three routes:

1. **Home (`/`)**: Introduces the BMI formula and standard classification ranges, and provides navigation to the calculator form.
2. **Calculator Form (`/bmi`)**: Uses controlled React state (`useState`) to manage height, height unit (`cm` or `m`), weight (`kg`), and validation errors. When submitted, the form validates that height and weight are positive numbers within realistic bounds and navigates to `/result` with the measurements encoded in URL query parameters (`?height=...&unit=...&weight=...`).
3. **Result View (`/result`)**: Reads the query parameters using `useSearchParams()`. If height is provided in centimeters, it converts it to meters (`heightInMeters = height / 100`), computes:

   `BMI = weight (kg) / (height (m) * height (m))`

   Based on the resulting BMI score, it classifies the user's health status:
   - **Underweight**: BMI < 18.5
   - **Normal**: 18.5 ≤ BMI < 25.0
   - **Overweight**: 25.0 ≤ BMI < 30.0
   - **Obese**: BMI ≥ 30.0

   It also positions a marker along a minimal BMI scale bar and provides a button to recalculate.

## DESIGN STEPS

### STEP 1: Initialize React Project
- Create the React project folder and install `react`, `react-dom`, `react-router-dom`, and `vite`.
- Run `npm install react-router-dom`.

### STEP 2: Set Up Routing
Create the routing structure with `react-router-dom` inside `src/index.js` (`BrowserRouter`) and `src/App.js` (`Routes`):
- Home route (`/`) – Overview & navigation to the calculator
- BMI Calculator route (`/bmi`) – Input form for height and weight
- Result route (`/result`) – Calculated BMI and health status category

### STEP 3: Design the BMI Form Page
- Create a form in `src/pages/BmiForm.js` to accept Height (in `cm` or `m`) and Weight (in `kg`).
- On form submit, navigate to `/result` with entered values via URL query parameters (`URLSearchParams`).

### STEP 4: Handle Input Validation
- Check whether height and weight are valid positive numbers within realistic bounds.
- Display clear inline error messages when invalid inputs are submitted.

### STEP 5: Perform BMI Calculation
- In `src/pages/Result.js`, extract `height`, `unit`, and `weight` from `useSearchParams()`.
- Convert height from `cm` to `m` when `unit === 'cm'`.
- Apply the BMI formula: `BMI = weight (kg) / (height (m))²`.

### STEP 6: Display Result
- Show the calculated BMI formatted to one decimal place.
- Display the corresponding health category badge (`Underweight`, `Normal`, `Overweight`, `Obese`) and scale marker.

### STEP 7: Navigation Options
- Provide a **Calculate Again** button linking back to `/bmi` and a **Home** link returning to `/`.

### STEP 8: Enhancements
- Style the application in `src/App.css` using a clean, responsive, minimalistic neutral palette and include a footer with `KUKKADAPU CHARAN TEJ | 212224040167`.

## PROGRAM

### `index.html`
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ex06 - BMI Calculator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/index.js"></script>
  </body>
</html>
```

### `src/index.js`
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
```

### `src/App.js`
```javascript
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
```

### `src/pages/Home.js`
```javascript
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="card">
      <p className="eyebrow">Health Metric</p>
      <h1 className="card-title">Body Mass Index Calculator</h1>
      <p className="card-desc">
        Calculate your Body Mass Index (BMI) using your height and weight to quickly
        evaluate your general health category.
      </p>

      <div className="formula-box">
        <span className="formula-label">Formula</span>
        <code className="formula-code">BMI = weight (kg) / height (m)²</code>
      </div>

      <ul className="category-list">
        <li>
          <span>Underweight</span>
          <span>&lt; 18.5</span>
        </li>
        <li>
          <span>Normal</span>
          <span>18.5 – 24.9</span>
        </li>
        <li>
          <span>Overweight</span>
          <span>25.0 – 29.9</span>
        </li>
        <li>
          <span>Obese</span>
          <span>&ge; 30.0</span>
        </li>
      </ul>

      <Link to="/bmi" className="btn-primary">
        Start Calculation
      </Link>
    </section>
  );
}

export default Home;
```

### `src/pages/BmiForm.js`
```javascript
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function BmiForm() {
  const navigate = useNavigate();
  const [height, setHeight] = useState('');
  const [unit, setUnit] = useState('cm');
  const [weight, setWeight] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const parsedHeight = parseFloat(height);
    const parsedWeight = parseFloat(weight);

    if (!Number.isFinite(parsedHeight) || parsedHeight <= 0) {
      setError('Please enter a valid positive height.');
      return;
    }

    if (unit === 'cm' && (parsedHeight < 40 || parsedHeight > 300)) {
      setError('Height in cm should be between 40 and 300.');
      return;
    }

    if (unit === 'm' && (parsedHeight < 0.4 || parsedHeight > 3.0)) {
      setError('Height in meters should be between 0.4 and 3.0.');
      return;
    }

    if (!Number.isFinite(parsedWeight) || parsedWeight <= 0 || parsedWeight > 500) {
      setError('Please enter a valid weight in kg (1 – 500).');
      return;
    }

    setError('');
    const params = new URLSearchParams({
      height: String(parsedHeight),
      unit,
      weight: String(parsedWeight),
    });
    navigate(`/result?${params.toString()}`);
  };

  const handleReset = () => {
    setHeight('');
    setWeight('');
    setUnit('cm');
    setError('');
  };

  return (
    <section className="card">
      <p className="eyebrow">Input Measurements</p>
      <h1 className="card-title">Enter Height &amp; Weight</h1>

      <form onSubmit={handleSubmit} className="bmi-form" noValidate>
        <div className="field">
          <div className="field-header">
            <label htmlFor="height-input">Height</label>
            <div className="unit-toggle" role="group" aria-label="Height unit">
              <button
                type="button"
                className={`unit-btn ${unit === 'cm' ? 'unit-active' : ''}`}
                onClick={() => setUnit('cm')}
              >
                cm
              </button>
              <button
                type="button"
                className={`unit-btn ${unit === 'm' ? 'unit-active' : ''}`}
                onClick={() => setUnit('m')}
              >
                m
              </button>
            </div>
          </div>
          <input
            id="height-input"
            type="number"
            step="any"
            min="0"
            placeholder={unit === 'cm' ? 'e.g. 172' : 'e.g. 1.72'}
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="weight-input">Weight (kg)</label>
          <input
            id="weight-input"
            type="number"
            step="any"
            min="0"
            placeholder="e.g. 68"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        {error && (
          <p className="error-msg" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Calculate BMI
          </button>
          <button type="button" className="btn-secondary" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}

export default BmiForm;
```

### `src/pages/Result.js`
```javascript
import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';

function getBmiDetails(bmi) {
  if (bmi < 18.5) {
    return {
      category: 'Underweight',
      tone: 'tone-underweight',
      note: 'Your BMI is below the standard healthy range.',
    };
  }
  if (bmi < 25) {
    return {
      category: 'Normal',
      tone: 'tone-normal',
      note: 'Your BMI is within the standard healthy weight range.',
    };
  }
  if (bmi < 30) {
    return {
      category: 'Overweight',
      tone: 'tone-overweight',
      note: 'Your BMI is slightly above the standard healthy range.',
    };
  }
  return {
    category: 'Obese',
    tone: 'tone-obese',
    note: 'Your BMI falls in the obese range.',
  };
}

function Result() {
  const [searchParams] = useSearchParams();
  const rawHeight = parseFloat(searchParams.get('height'));
  const unit = searchParams.get('unit') === 'm' ? 'm' : 'cm';
  const rawWeight = parseFloat(searchParams.get('weight'));

  const isValid =
    Number.isFinite(rawHeight) &&
    rawHeight > 0 &&
    Number.isFinite(rawWeight) &&
    rawWeight > 0;

  if (!isValid) {
    return (
      <section className="card">
        <p className="eyebrow">Invalid Data</p>
        <h1 className="card-title">Missing Measurements</h1>
        <p className="card-desc">
          Please enter valid height and weight values to view your BMI result.
        </p>
        <Link to="/bmi" className="btn-primary">
          Go to Calculator
        </Link>
      </section>
    );
  }

  const heightInMeters = unit === 'cm' ? rawHeight / 100 : rawHeight;
  const bmiValue = rawWeight / (heightInMeters * heightInMeters);
  const formattedBmi = bmiValue.toFixed(1);
  const details = getBmiDetails(bmiValue);
  const markerPercent = Math.min(Math.max(((bmiValue - 12) / (40 - 12)) * 100, 2), 98);

  return (
    <section className="card">
      <p className="eyebrow">Assessment Result</p>
      <div className="result-hero">
        <div className="bmi-score">{formattedBmi}</div>
        <span className={`status-pill ${details.tone}`}>{details.category}</span>
      </div>

      <p className="card-desc">{details.note}</p>

      <div className="scale-wrap" aria-label="BMI scale">
        <div className="scale-bar">
          <div className="scale-marker" style={{ left: `${markerPercent}%` }} />
        </div>
        <div className="scale-labels">
          <span>18.5</span>
          <span>25.0</span>
          <span>30.0</span>
        </div>
      </div>

      <div className="summary-row">
        <div>
          <span className="summary-label">Height</span>
          <span className="summary-value">
            {rawHeight} {unit}
          </span>
        </div>
        <div>
          <span className="summary-label">Weight</span>
          <span className="summary-value">{rawWeight} kg</span>
        </div>
      </div>

      <div className="form-actions">
        <Link to="/bmi" className="btn-primary">
          Calculate Again
        </Link>
        <Link to="/" className="btn-secondary">
          Home
        </Link>
      </div>
    </section>
  );
}

export default Result;
```

### `src/App.css`
```css
:root {
  --bg: #f7f7f5;
  --surface: #ffffff;
  --surface-muted: #f1f1ed;
  --border: #e4e4de;
  --text: #18181b;
  --text-muted: #71717a;
  --accent: #18181b;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 24px 16px;
}

.top-bar {
  width: 100%;
  max-width: 440px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
}

.app-tag {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  border: 1px solid var(--border);
  background: var(--surface);
  padding: 2px 9px;
  border-radius: 999px;
}

.brand-title {
  font-size: 0.95rem;
  font-weight: 600;
}

.nav-links {
  display: flex;
  gap: 6px;
}

.nav-link {
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-muted);
  padding: 6px 12px;
  border-radius: 999px;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.nav-link:hover {
  color: var(--text);
  background: var(--surface-muted);
}

.nav-link.active {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
}

.app-main {
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 24px 0;
}

.card {
  width: 100%;
  max-width: 440px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 8px 24px rgba(24, 24, 27, 0.04);
}

.eyebrow {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-bottom: 6px;
}

.card-title {
  font-size: 1.4rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-bottom: 10px;
}

.card-desc {
  font-size: 0.92rem;
  color: var(--text-muted);
  margin-bottom: 20px;
}

.formula-box {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 18px;
}

.formula-label {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.formula-code {
  font-size: 0.85rem;
  font-weight: 600;
}

.category-list {
  list-style: none;
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 22px;
}

.category-list li {
  display: flex;
  justify-content: space-between;
  padding: 10px 14px;
  font-size: 0.88rem;
  border-bottom: 1px solid var(--border);
}

.category-list li:last-child {
  border-bottom: none;
}

.category-list li span:last-child {
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.bmi-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 12px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.field label {
  font-size: 0.86rem;
  font-weight: 500;
}

.field input {
  width: 100%;
  padding: 11px 14px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg);
  color: var(--text);
  font-family: inherit;
  font-size: 0.96rem;
  outline: none;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.field input:focus {
  border-color: var(--accent);
  background: var(--surface);
}

.unit-toggle {
  display: inline-flex;
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 2px;
  background: var(--bg);
}

.unit-btn {
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 999px;
  cursor: pointer;
}

.unit-btn.unit-active {
  background: var(--accent);
  color: #ffffff;
}

.error-msg {
  font-size: 0.84rem;
  color: #b91c1c;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 10px;
  padding: 8px 12px;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 4px;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: 500;
  padding: 11px 18px;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.btn-primary {
  flex: 1;
  border: 1px solid var(--accent);
  background: var(--accent);
  color: #ffffff;
}

.btn-primary:hover {
  background: #27272a;
}

.btn-secondary {
  border: 1px solid var(--border);
  background: var(--surface-muted);
  color: var(--text);
}

.btn-secondary:hover {
  background: #e7e7e1;
}

.result-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 8px 0 12px;
}

.bmi-score {
  font-size: 2.6rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.status-pill {
  font-size: 0.84rem;
  font-weight: 600;
  padding: 5px 14px;
  border-radius: 999px;
}

.tone-underweight {
  background: #e0f2fe;
  color: #0369a1;
}

.tone-normal {
  background: #dcfce7;
  color: #15803d;
}

.tone-overweight {
  background: #fef3c7;
  color: #b45309;
}

.tone-obese {
  background: #fee2e2;
  color: #b91c1c;
}

.scale-wrap {
  margin-bottom: 20px;
}

.scale-bar {
  position: relative;
  height: 8px;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    #bae6fd 0% 23%,
    #bbf7d0 23% 46%,
    #fde68a 46% 64%,
    #fecaca 64% 100%
  );
  border: 1px solid var(--border);
}

.scale-marker {
  position: absolute;
  top: 50%;
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: var(--accent);
  border: 2px solid #ffffff;
  transform: translate(-50%, -50%);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
}

.scale-labels {
  display: flex;
  justify-content: space-around;
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-top: 6px;
}

.summary-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 20px;
}

.summary-row > div {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
}

.summary-label {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.summary-value {
  font-size: 0.95rem;
  font-weight: 600;
}

.app-footer {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.8rem;
  color: var(--text-muted);
  letter-spacing: 0.03em;
  padding-top: 8px;
}

.footer-sep {
  color: var(--border);
}

@media (max-width: 460px) {
  .card {
    padding: 22px 18px;
  }

  .form-actions {
    flex-direction: column;
  }
}
```

## OUTPUT
The BMI Calculator renders a minimalistic, responsive multi-route React application with Home (`/`), input validation form (`/bmi`) supporting `cm` and `m` height units, and Result view (`/result`) displaying the BMI score, health status category (`Underweight`, `Normal`, `Overweight`, `Obese`), scale indicator, and a footer displaying `KUKKADAPU CHARAN TEJ | 212224040167`.

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation using React state, routing, and event handling, and displays the BMI value along with the corresponding health category.
