# Customer Churn Prediction System

An end-to-end Machine Learning application that predicts whether a telecom customer is likely to churn based on customer information, subscription details, and service usage.

## Problem Statement

Customer churn occurs when customers stop using a company's services. Identifying customers who are likely to leave helps businesses take proactive retention measures.

## Project Objectives

- Predict customer churn using Machine Learning.
- Identify important factors influencing churn.
- Display churn predictions and probabilities.
- Store prediction history in MongoDB.
- Provide an interactive analytics dashboard.

## Technology Stack

| Area | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Data Analysis | Pandas, NumPy |
| Visualization | Matplotlib, Seaborn, Recharts |
| Machine Learning | Scikit-learn, XGBoost |
| Imbalanced Data | Imbalanced-learn |
| Explainability | SHAP |
| Backend | FastAPI |
| Frontend | React, Tailwind CSS |
| Database | MongoDB Atlas |
| Model Persistence | Joblib |
| Version Control | Git, GitHub |

## Machine Learning Workflow

1. Data collection
2. Exploratory Data Analysis (EDA)
3. Data cleaning and preprocessing
4. Train-test split
5. Feature encoding and scaling
6. Handling class imbalance
7. Model training and comparison
8. Hyperparameter tuning
9. Model evaluation
10. Model explainability using SHAP
11. Model serialization using Joblib

## Model Performance

**Selected model: Tuned XGBoost**

| Metric | Score |
|---|---:|
| Accuracy | 76.79% |
| Precision (Churn) | 55% |
| Recall (Churn) | 75% |
| F1-score (Churn) | 63% |
| ROC-AUC | 84.61% |

*These are the model's previously measured test-set results.*

## Application Features

- Customer churn prediction
- Churn probability estimation
- Interactive analytics dashboard
- Prediction history
- MongoDB-based prediction storage
- Model performance visualization

## Project Structure

```text
Customer_Churn_Prediction/
├── backend/
│   ├── app/
│   ├── models/
│   └── requirements.txt
├── frontend/
├── dataset/
├── notebooks/
├── .gitignore
└── README.md
```

## Dataset

IBM Telco Customer Churn dataset.

Source: https://www.kaggle.com/datasets/blastchar/telco-customer-churn

## Future Improvements

- Improve model performance and probability calibration.
- Add automated model monitoring.
- Deploy the application to cloud platforms.
- Add authentication and role-based access.
- Improve prediction history filtering and pagination.
