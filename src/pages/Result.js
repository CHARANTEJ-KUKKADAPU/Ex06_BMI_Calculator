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
