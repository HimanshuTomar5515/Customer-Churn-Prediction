import os
from pathlib import Path

from dotenv import load_dotenv
from pymongo import MongoClient

# Load environment variables from backend/.env
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

MONGODB_URI = os.getenv("MONGODB_URI")

if not MONGODB_URI:
    raise ValueError("MONGODB_URI is not configured in .env")

# Connect to MongoDB Atlas
client = MongoClient(MONGODB_URI)

# Verify connection
client.admin.command("ping")

# Select database and collection
db = client["customer_churn_db"]
predictions_collection = db["predictions"]

print("MongoDB connected successfully!")