import { useEffect, useState } from "react";
import API from "../services/api";
import { RefreshCw } from "lucide-react";

function History() {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/predictions");
      setPredictions(response.data.predictions);
    } catch (err) {
      setError("Unable to fetch prediction history.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="history-page">
      <div className="history-header">
        <div>
          <h1>Prediction History</h1>
          <p>View all previously generated predictions.</p>
        </div>

        <button onClick={fetchHistory}>
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {loading ? (
        <p>Loading predictions...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : predictions.length === 0 ? (
        <p>No predictions found.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Tenure</th>
                <th>Contract</th>
                <th>Monthly Charges</th>
                <th>Prediction</th>
                <th>Churn Probability</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {predictions.map((item, index) => (
                <tr key={item._id || index}>
                  <td>Customer {predictions.length - index}</td>
                  <td>{item.tenure} months</td>
                  <td>{item.Contract}</td>
                  <td>${Number(item.MonthlyCharges).toFixed(2)}</td>
                  <td>
                    <span
                      className={
                        item.prediction === "Churn"
                          ? "status-churn"
                          : "status-no-churn"
                      }
                    >
                      {item.prediction}
                    </span>
                  </td>
                  <td>
                    {(item.churn_probability * 100).toFixed(2)}%
                  </td>
                  <td>
                    {new Date(item.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default History;