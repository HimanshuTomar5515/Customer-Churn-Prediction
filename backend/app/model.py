import joblib
from pathlib import Path

MODEL_PATH = (
    Path(__file__).resolve().parent.parent
    / "models"
    / "churn_pipeline.joblib"
)

model = joblib.load(MODEL_PATH)