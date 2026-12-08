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
