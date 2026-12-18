
const API_BASE = "http://127.0.0.1:5000";

// Soil moisture chart
let farmChart;

function initializeChart() {
    const canvas = document.getElementById("farmChart");
    if (!canvas || typeof Chart === "undefined") return;

    farmChart = new Chart(canvas, {
        type: "line",
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "Soil Moisture (%)",
                data: [45, 52, 48, 60, 55, 67, 62],
                borderColor: "#16a34a",
                backgroundColor: "rgba(22,163,74,0.15)",
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

// Update dashboard sensor values
function refreshSensors() {
    const moisture = Math.floor(Math.random() * 30) + 40;
    const temperature = Math.floor(Math.random() * 10) + 25;

    const moistureElement = document.getElementById("iotMoisture");
    const temperatureElement = document.getElementById("iotTemperature");

    if (moistureElement) moistureElement.textContent = moisture + "%";
    if (temperatureElement) temperatureElement.textContent = temperature + "°C";

    if (farmChart) {
        farmChart.data.datasets[0].data.push(moisture);
        farmChart.data.datasets[0].data.shift();
        farmChart.update();
    }
}

// Weather information
async function loadWeather() {
    const cityInput = document.getElementById("city");
    const result = document.getElementById("weatherResult");

    if (!cityInput || !result) return;

    const city = cityInput.value.trim();

    if (!city) {
        result.textContent = "Please enter a city name.";
        return;
    }

    result.textContent = "Loading weather...";

    try {
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            result.textContent = "City not found.";
            return;
        }

        const location = geoData.results[0];

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,precipitation`
        );

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        result.textContent =
            `${location.name}: ${current.temperature_2m}°C | ` +
            `Humidity: ${current.relative_humidity_2m}% | ` +
            `Rainfall: ${current.precipitation} mm`;

    } catch (error) {
        result.textContent = "Unable to load weather. Check your internet connection.";
        console.error(error);
    }
}

// Crop recommendation
async function recommendCrop() {
    const fields = {
        N: "nitrogen",
        P: "phosphorus",
        K: "potassium",
        ph: "soilPh",
        rainfall: "soilRainfall",
        temperature: "soilTemperature",
        humidity: "humidity"
    };

    const data = {};

    for (const key in fields) {
        const element = document.getElementById(fields[key]);

        if (!element || element.value.trim() === "") {
            alert("Please fill in all crop recommendation fields.");
            return;
        }

        data[key] = Number(element.value);

        if (!Number.isFinite(data[key])) {
            alert("Please enter valid numbers.");
            return;
        }
    }

    const result = document.getElementById("cropResult");
    if (!result) return;

    result.textContent = "Analyzing soil data...";

    try {
        const response = await fetch(`${API_BASE}/api/predict`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const output = await response.json();

        if (!response.ok) {
            throw new Error(output.error || "Prediction failed.");
        }

        result.textContent =
            "Recommended Crop: " + output.recommended_crop;

    } catch (error) {
        result.textContent = "Could not connect to the AI server. Please start the backend.";
        console.error(error);
    }
}

// Get latest ESP32 sensor data
async function loadSensorData() {
    try {
        const response = await fetch(`${API_BASE}/api/latest-sensor`);

        if (!response.ok) throw new Error("Sensor request failed");

        const data = await response.json();

        if (data.moisture !== undefined) {
            document.getElementById("iotMoisture").textContent =
                data.moisture + "%";
        }

        if (data.temperature !== undefined) {
            document.getElementById("iotTemperature").textContent =
                data.temperature + "°C";
        }

        document.getElementById("sensorConnection").textContent = "Connected";
        document.getElementById("iotStatus").textContent = "Live sensor data";

    } catch (error) {
        document.getElementById("sensorConnection").textContent = "Offline";
        document.getElementById("iotStatus").textContent = "Waiting for sensor data";
    }
}

// Irrigation demo button
function toggleIrrigation() {
    const status = document.getElementById("irrigationStatus");
    const button = document.getElementById("irrigationButton");

    if (!status || !button) return;

    const isOn = button.dataset.state === "on";

    if (isOn) {
        button.dataset.state = "off";
        button.textContent = "Turn Irrigation ON";
        status.textContent = "Irrigation is OFF";
    } else {
        button.dataset.state = "on";
        button.textContent = "Turn Irrigation OFF";
        status.textContent = "Irrigation is ON (demo)";
    }
}

// Start dashboard
document.addEventListener("DOMContentLoaded", () => {
    initializeChart();
    refreshSensors();
    loadSensorData();

    setInterval(loadSensorData, 10000);
});
