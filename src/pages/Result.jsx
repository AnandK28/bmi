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
