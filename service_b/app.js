const express = require("express");
const axios = require("axios");
const app = express();
const port = 5001;

app.use(express.json());

const SERVICE_A_URL = "http://service_a:5000";

// Получение и агрегация данных
app.get("/", async (req, res) => {
  try {
    console.log("Service B: Requesting data from Service A...");
    const response = await axios.get(`${SERVICE_A_URL}/data`);
    const serviceAData = response.data;

    const combinedData = {
      service_b_received_at: new Date().toISOString(),
      source_data: serviceAData,
      processed_by: "Service B",
      message: `Data successfully received from Service A (ID: ${serviceAData.id})`,
      additional_info: {
        temperature_status: serviceAData.temperature > 25 ? "high" : "normal",
        processed_timestamp: new Date().toISOString(),
      },
    };

    console.log("Service B: Combined data sent to client");
    res.json(combinedData);
  } catch (error) {
    console.error("Service B: Error:", error.message);
    res.status(500).json({
      error: "Failed to get data from Service A",
      details: error.message,
      timestamp: new Date().toISOString(),
    });
  }
});

// Проверка здоровья обоих сервисов
app.get("/health", async (req, res) => {
  const healthStatus = {
    service_b: "healthy",
    service_a: "unknown",
    timestamp: new Date().toISOString(),
  };

  try {
    const response = await axios.get(`${SERVICE_A_URL}/health`, {
      timeout: 5000,
    });
    healthStatus.service_a = response.status === 200 ? "healthy" : "unhealthy";
    healthStatus.service_a_details = response.data;
  } catch (error) {
    healthStatus.service_a = "unreachable";
    healthStatus.service_a_error = error.message;
  }

  res.json(healthStatus);
});

// Главная страница
app.get("/info", (req, res) => {
  res.json({
    message: "Service B - Data Aggregator is running!",
    endpoints: ["/", "/health", "/info"],
    description:
      "This service fetches data from Service A and adds additional processing",
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`✅ Service B running on http://0.0.0.0:${port}`);
});
