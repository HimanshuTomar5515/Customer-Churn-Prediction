import { useState } from "react";
import API from "../services/api";

const initialForm = {
  SeniorCitizen: 0,
  tenure: 12,
  MonthlyCharges: 70,
  TotalCharges: 840,

  gender: "Male",
  Partner: "No",
  Dependents: "No",

  PhoneService: "Yes",
  MultipleLines: "No",

  InternetService: "Fiber optic",
  OnlineSecurity: "No",
  OnlineBackup: "No",
  DeviceProtection: "No",
  TechSupport: "No",
  StreamingTV: "No",
  StreamingMovies: "No",

  Contract: "Month-to-month",
  PaperlessBilling: "Yes",
  PaymentMethod: "Electronic check",
};

function Predict() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: [
        "SeniorCitizen",
        "tenure",
        "MonthlyCharges",
        "TotalCharges",
      ].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await API.post("/predict", form);
      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Prediction failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const renderSelect = (label, name, options) => (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>

      <select
        id={name}
        name={name}
        value={form[name]}
        onChange={handleChange}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  const renderNumber = (label, name, min, max, step = 1) => (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        type="number"
        name={name}
        min={min}
        max={max}
        step={step}
        value={form[name]}
        onChange={handleChange}
        required
      />
    </div>
  );

  return (
    <div className="predict-page">
      <h1>Predict Customer Churn</h1>
      <p>Enter customer details to predict the likelihood of churn.</p>

      <form onSubmit={handleSubmit}>
        <section className="form-section">
          <h2>Customer Information</h2>

          <div className="form-grid">
            {renderNumber("Senior Citizen (0 = No, 1 = Yes)", "SeniorCitizen", 0, 1)}
            {renderNumber("Tenure (Months)", "tenure", 0, 72)}
            {renderNumber("Monthly Charges", "MonthlyCharges", 0, 200, 0.01)}
            {renderNumber("Total Charges", "TotalCharges", 0, 100000, 0.01)}

            {renderSelect("Gender", "gender", ["Male", "Female"])}
            {renderSelect("Partner", "Partner", ["Yes", "No"])}
            {renderSelect("Dependents", "Dependents", ["Yes", "No"])}
          </div>
        </section>

        <section className="form-section">
          <h2>Services Information</h2>

          <div className="form-grid">
            {renderSelect("Phone Service", "PhoneService", ["Yes", "No"])}
            {renderSelect("Multiple Lines", "MultipleLines", ["Yes", "No", "No phone service"])}

            {renderSelect("Internet Service", "InternetService", ["DSL", "Fiber optic", "No"])}
            {renderSelect("Online Security", "OnlineSecurity", ["Yes", "No", "No internet service"])}
            {renderSelect("Online Backup", "OnlineBackup", ["Yes", "No", "No internet service"])}
            {renderSelect("Device Protection", "DeviceProtection", ["Yes", "No", "No internet service"])}
            {renderSelect("Tech Support", "TechSupport", ["Yes", "No", "No internet service"])}
            {renderSelect("Streaming TV", "StreamingTV", ["Yes", "No", "No internet service"])}
            {renderSelect("Streaming Movies", "StreamingMovies", ["Yes", "No", "No internet service"])}
          </div>
        </section>

        <section className="form-section">
          <h2>Billing Information</h2>

          <div className="form-grid">
            {renderSelect("Contract", "Contract", ["Month-to-month", "One year", "Two year"])}
            {renderSelect("Paperless Billing", "PaperlessBilling", ["Yes", "No"])}
            {renderSelect("Payment Method", "PaymentMethod", [
              "Electronic check",
              "Mailed check",
              "Bank transfer (automatic)",
              "Credit card (automatic)",
            ])}
          </div>
        </section>

        <button type="submit" disabled={loading}>
          {loading ? "Predicting..." : "Predict Churn"}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {result && (
        <div className="prediction-result">
          <h2>Prediction Result</h2>
          <h3>{result.prediction}</h3>
          <p>
            Churn Probability: {(result.churn_probability * 100).toFixed(2)}%
          </p>
        </div>
      )}
    </div>
  );
}

export default Predict;