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
- [src/App.jsx](src/App.jsx)
- [src/pages/Home.jsx](src/pages/Home.jsx)
- [src/pages/BmiForm.jsx](src/pages/BmiForm.jsx)
- [src/pages/Result.jsx](src/pages/Result.jsx)
- [src/App.css](src/App.css)
- [src/index.css](src/index.css)

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation using React state, routing, and event handling, and displays the BMI value along with the corresponding health category.
