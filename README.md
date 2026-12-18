🌱 Smart Agri Nexus – AI Powered Smart Agriculture

Smart Agri Nexus is an AI-powered smart agriculture platform designed to help farmers make better farming decisions using soil data, weather information, crop recommendations, and IoT-based monitoring.

🚀 Features

- AI Crop Recommendation: Recommends suitable crops based on soil nutrients and environmental conditions.
- Weather Updates: Displays temperature, humidity, and rainfall information.
- Soil Monitoring: Tracks soil moisture and temperature using sensor data.
- IoT Integration: Supports ESP32-based soil moisture monitoring.
- Smart Irrigation: Includes a demo irrigation control interface.
- Interactive Dashboard: Displays agricultural information in an easy-to-use interface.

🛠️ Technologies Used

Frontend

- HTML5
- CSS3
- JavaScript
- Chart.js

Backend

- Python
- Flask
- Flask-CORS
- Scikit-learn
- Pandas
- NumPy
- Joblib

Hardware

- ESP32
- Capacitive Soil Moisture Sensor

📁 Project Structure

smart-agri-nexus/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── train_model.py
│   └── data/
│       └── crop_recommendation.csv
│
└── esp32/
    └── soil_monitor.ino

⚙️ Installation

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Install Python dependencies

pip install -r backend/requirements.txt

3. Train the AI model

cd backend
python train_model.py

4. Start the backend

python app.py

The backend runs at:

http://127.0.0.1:5000

5. Open the frontend

Open "frontend/index.html" using a local web server.

🌐 Deployment

- Frontend: GitHub Pages
- Backend: Render or another Python hosting platform

Update the API address in "script.js" when deploying the backend.

🔮 Future Enhancements

- Real-time weather-based crop suggestions
- AI-powered plant disease detection
- Automatic irrigation using IoT hardware
- Soil nutrient analysis
- Farmer mobile application
- Multilingual support for farmers

⚠️ Important Notes

- The included CSV sample is for testing only. Use a larger, validated dataset for meaningful crop recommendations.
- The irrigation button is currently a frontend demonstration and does not control a physical pump.
- ESP32 temperature readings are placeholders until a real temperature sensor is connected.
- Configure the backend URL and sensor network settings before deployment.

👨‍💻 Developer

Sayed Altamash

Project: Smart Agri Nexus

📄 License

This project is available for educational and learning purposes.
