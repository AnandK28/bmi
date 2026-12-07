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
