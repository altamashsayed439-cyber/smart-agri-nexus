
import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# Dataset location
BASE_DIR = os.path.dirname(__file__)
DATA_PATH = os.path.join(
    BASE_DIR, "data", "crop_recommendation.csv"
)

MODEL_PATH = os.path.join(
    BASE_DIR, "crop_model.joblib"
)

# Load dataset
data = pd.read_csv(DATA_PATH)

# Required columns
features = [
    "N", "P", "K",
    "temperature", "humidity",
    "ph", "rainfall"
]

X = data[features]
y = data["label"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Train AI model
model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)

print("Training AI crop recommendation model...")

model.fit(X_train, y_train)

# Test model
predictions = model.predict(X_test)
accuracy = accuracy_score(y_test, predictions)

print("Model training completed!")
print(f"Model accuracy: {accuracy * 100:.2f}%")

# Save trained model
joblib.dump(model, MODEL_PATH)

print("Model saved successfully!")
