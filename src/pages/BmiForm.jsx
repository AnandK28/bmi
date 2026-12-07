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
