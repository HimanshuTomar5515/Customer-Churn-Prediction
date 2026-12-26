
from fastapi import FastAPI
import pandas as pd
from datetime import datetime, timezone

from app.schemas import CustomerData
from app.model import model
from app.database import predictions_collection
from fastapi.middleware.cors import CORSMiddleware
from fastapi import HTTPException
from pymongo.errors import PyMongoError

app = FastAPI(
    title="Customer Churn Prediction API",
    description="API to predict whether a telecom customer will churn.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Customer Churn Prediction API is running!"}


@app.post("/predict")
def predict_churn(customer: CustomerData):

    try:
        customer_data = customer.model_dump()
        customer_df = pd.DataFrame([customer_data])

        prediction = model.predict(customer_df)[0]
        probability = model.predict_proba(customer_df)[0][1]

        result = {
            "prediction": "Churn" if prediction == 1 else "No Churn",
            "churn_probability": round(float(probability), 4)
        }

        document = {
            **customer_data,
            **result,
            "created_at": datetime.now(timezone.utc)
        }

        predictions_collection.insert_one(document)

        return result

    except PyMongoError:
        raise HTTPException(
            status_code=503,
            detail="Database unavailable. Prediction could not be saved."
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred during prediction."
        )

@app.get("/predictions")
def get_predictions():

    predictions = list(
        predictions_collection.find(
            {},
            {"_id": 0}
        ).sort("created_at", -1)
    )

    return {
        "total": len(predictions),
        "predictions": predictions
    }

@app.get("/dashboard/stats")
def get_dashboard_stats():

    total = predictions_collection.count_documents({})

    churn = predictions_collection.count_documents({
        "prediction": "Churn"
    })

    no_churn = predictions_collection.count_documents({
        "prediction": "No Churn"
    })

    churn_rate = (churn / total * 100) if total > 0 else 0

    return {
        "total_predictions": total,
        "churn_customers": churn,
        "no_churn_customers": no_churn,
        "churn_rate": round(churn_rate, 2)
    }

@app.get("/dashboard/probabilities")
def get_probability_distribution():

    predictions = list(
        predictions_collection.find(
            {},
            {"_id": 0, "churn_probability": 1}
        )
    )

    ranges = {
        "0-20%": 0,
        "20-40%": 0,
        "40-60%": 0,
        "60-80%": 0,
        "80-100%": 0
    }

    for item in predictions:
        probability = item["churn_probability"]

        if probability < 0.2:
            ranges["0-20%"] += 1
        elif probability < 0.4:
            ranges["20-40%"] += 1
        elif probability < 0.6:
            ranges["40-60%"] += 1
        elif probability < 0.8:
            ranges["60-80%"] += 1
        else:
            ranges["80-100%"] += 1

    return [
        {"range": key, "customers": value}
        for key, value in ranges.items()
    ]

@app.get("/model/info")
def get_model_info():

    return {
        "model_name": "XGBoost Classifier",
        "problem_type": "Binary Classification",
        "target": "Customer Churn",
        "classes": ["No Churn", "Churn"],
        "evaluation_metrics": {
            "accuracy": 76.79,
            "precision": 55,
            "recall": 75,
            "f1_score": 63,
            "roc_auc": 84.61
        }
    }