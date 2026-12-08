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
