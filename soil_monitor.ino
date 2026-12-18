
#include <WiFi.h>
#include <HTTPClient.h>

// Your WiFi details
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";

// Replace with your computer's local IP address
const char* serverURL = "http://192.168.1.5:5000/api/sensor";

// Soil moisture sensor pin
const int soilPin = 34;

// Calibration values: adjust for your sensor
const int dryValue = 3200;
const int wetValue = 1300;

void setup() {
    Serial.begin(115200);

    WiFi.begin(ssid, password);

    Serial.print("Connecting to WiFi");

    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }

    Serial.println("\nWiFi Connected!");
    Serial.println(WiFi.localIP());
}

void loop() {
    if (WiFi.status() == WL_CONNECTED) {

        int sensorValue = analogRead(soilPin);

        int moisture = map(
            sensorValue,
            dryValue,
            wetValue,
            0,
            100
        );

        moisture = constrain(moisture, 0, 100);

        HTTPClient http;

        http.begin(serverURL);
        http.addHeader("Content-Type", "application/json");

        String jsonData =
            "{\"moisture\":" + String(moisture) +
            ",\"temperature\":28.0}";

        int responseCode = http.POST(jsonData);

        Serial.print("Soil Moisture: ");
        Serial.print(moisture);
        Serial.println("%");

        Serial.print("Server Response: ");
        Serial.println(responseCode);

        http.end();
    }

    delay(10000);
}
