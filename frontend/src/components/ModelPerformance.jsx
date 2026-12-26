import { useEffect, useState } from "react";
import API from "../services/api";

function ModelPerformance() {
  const [modelInfo, setModelInfo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchModelInfo = async () => {
      try {
        const response = await API.get("/model/info");
        setModelInfo(response.data);
      } catch (err) {
        setError("Unable to load model information.");
      }
    };

    fetchModelInfo();
  }, []);

  if (error) return <p className="error-message">{error}</p>;
  if (!modelInfo) return <p>Loading model performance...</p>;

  const metrics = [
    { label: "Accuracy", value: modelInfo.evaluation_metrics.accuracy },
    { label: "Precision", value: modelInfo.evaluation_metrics.precision },
    { label: "Recall", value: modelInfo.evaluation_metrics.recall },
    { label: "F1 Score", value: modelInfo.evaluation_metrics.f1_score },
    { label: "ROC-AUC", value: modelInfo.evaluation_metrics.roc_auc },
  ];

  return (
    <section className="model-performance">
      <div className="model-heading">
        <div>
          <h2>Model Performance</h2>
          <p>{modelInfo.model_name} · {modelInfo.problem_type}</p>
        </div>
        <span className="model-badge">Trained Model</span>
      </div>

      <div className="metrics-grid">
        {metrics.map((metric) => (
          <div className="metric-card" key={metric.label}>
            <p>{metric.label}</p>
            <h3>{metric.value}%</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ModelPerformance;