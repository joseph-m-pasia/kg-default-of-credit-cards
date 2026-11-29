
import { useState } from "react";
import "./index.css";

interface PredictionResult {
  prediction: number;
  probability: number;
  risk_category: string;
}

function App() {
  const [limitBal, setLimitBal] = useState("50000");
  const [age, setAge] = useState("35");
  const [pay1, setPay1] = useState("0");
  const [billAmt1, setBillAmt1] = useState("5000");
  const [billAmt2, setBillAmt2] = useState("0");
  const [billAmt3, setBillAmt3] = useState("0");
  const [billAmt4, setBillAmt4] = useState("0");
  const [billAmt5, setBillAmt5] = useState("0");
  const [billAmt6, setBillAmt6] = useState("0");
  const [payAmt1, setPayAmt1] = useState("1000");
  const [payAmt2, setPayAmt2] = useState("0");
  const [payAmt3, setPayAmt3] = useState("0");
  const [payAmt4, setPayAmt4] = useState("0");
  const [payAmt5, setPayAmt5] = useState("0");
  const [payAmt6, setPayAmt6] = useState("0");
  const [education, setEducation] = useState("2");
  const [marriage, setMarriage] = useState("1");
  const [sex, setSex] = useState("1");

  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setResult(null);
    setError("");
    setLoading(true);

    const data = {
      LIMIT_BAL: Number(limitBal),
      AGE: Number(age),
      PAY_1: Number(pay1),
      BILL_AMT1: Number(billAmt1),
      BILL_AMT2: Number(billAmt2),
      BILL_AMT3: Number(billAmt3),
      BILL_AMT4: Number(billAmt4),
      BILL_AMT5: Number(billAmt5),
      BILL_AMT6: Number(billAmt6),
      PAY_AMT1: Number(payAmt1),
      PAY_AMT2: Number(payAmt2),
      PAY_AMT3: Number(payAmt3),
      PAY_AMT4: Number(payAmt4),
      PAY_AMT5: Number(payAmt5),
      PAY_AMT6: Number(payAmt6),
      EDUCATION: Number(education),
      MARRIAGE: Number(marriage),
      SEX: Number(sex),
    };

    try {
      const response = await fetch("/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(`API error (${response.status}): ${message}`);
      }

      const predictionResult: PredictionResult = await response.json();

      console.log("Prediction result:", predictionResult);
      setResult(predictionResult);
    } catch (err) {
      console.error("Prediction error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  };

  
  return (
    <div className="app">
      <div className="container">
        <h1>Credit Card Default Prediction</h1>

        <p className="subtitle">
          Enter customer information to predict the probability of credit
          card default.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Credit information */}

          <h2>Credit Information</h2>

          <div className="form-group">
            <label htmlFor="limitBal">Credit Limit</label>
            <small className="field-description">
              Amount of the assigned credit limit (NT$).
            </small>
            <input
              id="limitBal"
              type="number"
              min="0"
              value={limitBal}
              onChange={(e) => setLimitBal(e.target.value)}
              required
            />
          </div>

          {/* Personal information */}

          <h2>Personal Information</h2>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <small className="field-description">
              Age of the credit card holder in years.
            </small>
            <input
              id="age"
              type="number"
              min="18"
              max="100"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="sex">Gender</label>
            <small className="field-description">
              Gender of the credit card holder.
            </small>
            <select
              id="sex"
              value={sex}
              onChange={(e) => setSex(e.target.value)}
              required
            >
              <option value="1">Male</option>
              <option value="2">Female</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="education">Education Level</label>
            <small className="field-description">
              Highest reported education level.
            </small>
            <select
              id="education"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              required
            >
              <option value="1">Graduate school</option>
              <option value="2">University</option>
              <option value="3">High school</option>
              <option value="4">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="marriage">Marital Status</label>
            <small className="field-description">
              Marital status of the credit card holder.
            </small>
            <select
              id="marriage"
              value={marriage}
              onChange={(e) => setMarriage(e.target.value)}
              required
            >
              <option value="1">Married</option>
              <option value="2">Single</option>
              <option value="3">Other</option>
            </select>
          </div>

          {/* Repayment status */}

          <h2>Repayment Status</h2>

          <div className="form-group">
            <label htmlFor="pay1">Repayment Status – Most Recent Month</label>
            <small className="field-description">
              Previous repayment status: -2 = No consumption, -1 = Paid duly,
              0 = Revolving credit / no delay, 1 = One month delay, 2 = Two
              months delay, and so on.
            </small>
            <select
              id="pay1"
              value={pay1}
              onChange={(e) => setPay1(e.target.value)}
              required
            >
              <option value="-2">-2: No consumption</option>
              <option value="-1">-1: Paid duly</option>
              <option value="0">0: Revolving credit / no delay</option>
              <option value="1">1: Payment delayed by 1 month</option>
              <option value="2">2: Payment delayed by 2 months</option>
              <option value="3">3: Payment delayed by 3 months</option>
              <option value="4">4: Payment delayed by 4 months</option>
              <option value="5">5: Payment delayed by 5 months</option>
              <option value="6">6: Payment delayed by 6 months</option>
              <option value="7">7: Payment delayed by 7 months</option>
              <option value="8">8: Payment delayed by 8+ months</option>
            </select>
          </div>

          {/* Billing history */}

          <h2>Billing History</h2>

          <div className="form-group">
            <label htmlFor="billAmt1">Bill Amount – Most Recent Month</label>
            <small className="field-description">
              Amount of the most recent bill statement (NT$).
            </small>
            <input
              id="billAmt1"
              type="number"
              step="any"
              value={billAmt1}
              onChange={(e) => setBillAmt1(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="billAmt2">Bill Amount – 1 Month Ago</label>
            <small className="field-description">
              Amount of the bill statement from one month before the most
              recent month (NT$).
            </small>
            <input
              id="billAmt2"
              type="number"
              step="any"
              value={billAmt2}
              onChange={(e) => setBillAmt2(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="billAmt3">Bill Amount – 2 Months Ago</label>
            <small className="field-description">
              Amount of the bill statement from two months before the most
              recent month (NT$).
            </small>
            <input
              id="billAmt3"
              type="number"
              step="any"
              value={billAmt3}
              onChange={(e) => setBillAmt3(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="billAmt4">Bill Amount – 3 Months Ago</label>
            <small className="field-description">
              Amount of the bill statement from three months before the most
              recent month (NT$).
            </small>
            <input
              id="billAmt4"
              type="number"
              step="any"
              value={billAmt4}
              onChange={(e) => setBillAmt4(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="billAmt5">Bill Amount – 4 Months Ago</label>
            <small className="field-description">
              Amount of the bill statement from four months before the most
              recent month (NT$).
            </small>
            <input
              id="billAmt5"
              type="number"
              step="any"
              value={billAmt5}
              onChange={(e) => setBillAmt5(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="billAmt6">Bill Amount – 5 Months Ago</label>
            <small className="field-description">
              Amount of the bill statement from five months before the most
              recent month (NT$).
            </small>
            <input
              id="billAmt6"
              type="number"
              step="any"
              value={billAmt6}
              onChange={(e) => setBillAmt6(e.target.value)}
              required
            />
          </div>

          {/* Payment history */}

          <h2>Payment History</h2>

          <div className="form-group">
            <label htmlFor="payAmt1">Payment Amount – Most Recent Month</label>
            <small className="field-description">
              Amount of the most recent previous payment (NT$).
            </small>
            <input
              id="payAmt1"
              type="number"
              step="any"
              min="0"
              value={payAmt1}
              onChange={(e) => setPayAmt1(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="payAmt2">Payment Amount – 1 Month Ago</label>
            <small className="field-description">
              Amount of the previous payment made one month before the most
              recent month (NT$).
            </small>
            <input
              id="payAmt2"
              type="number"
              step="any"
              min="0"
              value={payAmt2}
              onChange={(e) => setPayAmt2(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="payAmt3">Payment Amount – 2 Months Ago</label>
            <small className="field-description">
              Amount of the previous payment made two months before the most
              recent month (NT$).
            </small>
            <input
              id="payAmt3"
              type="number"
              step="any"
              min="0"
              value={payAmt3}
              onChange={(e) => setPayAmt3(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="payAmt4">Payment Amount – 3 Months Ago</label>
            <small className="field-description">
              Amount of the previous payment made three months before the most
              recent month (NT$).
            </small>
            <input
              id="payAmt4"
              type="number"
              step="any"
              min="0"
              value={payAmt4}
              onChange={(e) => setPayAmt4(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="payAmt5">Payment Amount – 4 Months Ago</label>
            <small className="field-description">
              Amount of the previous payment made four months before the most
              recent month (NT$).
            </small>
            <input
              id="payAmt5"
              type="number"
              step="any"
              min="0"
              value={payAmt5}
              onChange={(e) => setPayAmt5(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="payAmt6">Payment Amount – 5 Months Ago</label>
            <small className="field-description">
              Amount of the previous payment made five months before the most
              recent month (NT$).
            </small>
            <input
              id="payAmt6"
              type="number"
              step="any"
              min="0"
              value={payAmt6}
              onChange={(e) => setPayAmt6(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Predicting..." : "Predict"}
          </button>
        </form>

        {error && (
          <div className="error" role="alert">
            <h2>Prediction Error</h2>
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div className="result" aria-live="polite">
            <h2>Prediction Result</h2>
            <p>
              <strong>Risk Category:</strong>{" "}
              {result.prediction === 1 ? "Default" : "No Default"}
            </p>
          </div>
        )}


 {/* About the application and dataset */}

    <section className="about-section">
      <h2>About This Application</h2>

      <p>
        This application demonstrates the use of machine learning to
        predict credit card payment defaults. It uses a trained
        Logistic Regression model to estimate the probability that
        a customer will default on their payment obligations in the
        following month.
      </p>

      <h3>Dataset</h3>

      <p>
        The model is based on the{" "}
        <strong>Default of Credit Card Clients Dataset</strong>,
        publicly available on{" "}
        <a
          href="https://www.kaggle.com/datasets/uciml/default-of-credit-card-clients"
          target="_blank"
          rel="noopener noreferrer"
          >
          Kaggle
        </a>
        . Originally published in the UCI Machine Learning Repository,
        the dataset contains information on 30,000 credit card clients
        in Taiwan.
      </p>

      <p>
        The dataset includes 23 explanatory variables covering:
      </p>

      <ul>
        <li>
          <strong>Demographic information:</strong> Age, gender,
          education level and marital status.
        </li>
        <li>
          <strong>Credit information:</strong> Assigned credit limit.
        </li>
        <li>
          <strong>Repayment history:</strong> Monthly repayment status
          over the previous six months, including payment delays.
        </li>
        <li>
          <strong>Billing information:</strong> Monthly outstanding
          bill amounts over the previous six months.
        </li>
        <li>
          <strong>Payment information:</strong> Amounts paid by
          customers over the previous six months.
        </li>
      </ul>

      <p>
        The target variable indicates whether a customer defaulted
        on their payment in the following month.
      </p>

      <h3>Model Output</h3>

      <ul>
        <li>
          <strong>Risk Category:</strong> Risk classification based
          on predefined probability thresholds.
        </li>
      </ul>

      <p className="disclaimer">
        <strong>Disclaimer:</strong> This is an educational portfolio
        project demonstrating machine learning techniques. Predictions
        are illustrative and should not be used as the sole basis for
        actual lending or credit decisions.
      </p>
    </section>





      </div>
    </div>
  );
}

export default App;
