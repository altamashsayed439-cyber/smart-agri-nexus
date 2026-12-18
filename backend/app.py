
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import math
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Load trained AI model
MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "crop_model.joblib"
)

model = None

if os.path.exists(MODEL_PATH):
    model = joblib.load(MODEL_PATH)
    print("AI Crop Model Loaded Successfully!")
else:
    print("Warning: Model not found. Train the model first.")

# Store latest sensor reading
latest_sensor = {
    "moisture": None,
    "temperature": None,
    "updated_at": None
}


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Smart Agri Nexus API is running!",
        "model_loaded": model is not None
    })


# AI Crop Recommendation
@app.route("/api/predict", methods=["POST"])
def predict_crop():

    if model is None:
        return jsonify({
            "error": "AI model not available. Train the model first."
        }), 503

    data = request.get_json(silent=True) or {}

    features = [
        "N", "P", "K",
        "temperature", "humidity",
        "ph", "rainfall"
    ]

    try:
        values = [float(data[key]) for key in features]

        if not all(math.isfinite(value) for value in values):
            raise ValueError("Values must be finite numbers.")

        if any(value < 0 for value in values):
            raise ValueError("Values cannot be negative.")

        if not 0 <= values[5] <= 14:
            raise ValueError("Soil pH must be between 0 and 14.")

        prediction = model.predict([values])[0]

        return jsonify({
            "success": True,
            "recommended_crop": str(prediction)
        })

    except KeyError as error:
        return jsonify({
            "error": f"Missing field: {error}"
        }), 400

    except (ValueError, TypeError) as error:
        return jsonify({
            "error": str(error)
        }), 400

    except Exception as error:
        return jsonify({
            "error": "Prediction failed."
        }), 500


# Receive ESP32 sensor data
@app.route("/api/sensor", methods=["POST"])
def receive_sensor():

    global latest_sensor

    data = request.get_json(silent=True) or {}

    try:
        moisture = float(data["moisture"])
        temperature = float(data["temperature"])

        if not math.isfinite(moisture) or not math.isfinite(temperature):
            raise ValueError("Sensor values must be finite.")

        if not 0 <= moisture <= 100:
            raise ValueError("Moisture must be between 0 and 100.")

        if not -50 <= temperature <= 100:
            raise ValueError("Invalid temperature.")

        latest_sensor = {
            "moisture": moisture,
            "temperature": temperature,
            "updated_at": datetime.now().isoformat()
        }

        return jsonify({
            "success": True,
            "message": "Sensor data received!"
        })

    except (KeyError, ValueError, TypeError) as error:
        return jsonify({
            "error": str(error)
        }), 400


# Send latest sensor data to dashboard
@app.route("/api/latest-sensor", methods=["GET"])
def get_sensor():

    return jsonify(latest_sensor)


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
