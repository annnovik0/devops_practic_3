const express = require("express");
const app = express();
const port = 5000;

// Middleware для обработки JSON
app.use(express.json());

// Генерация случайных данных
app.get("/data", (req, res) => {
  const data = {
    id: Math.floor(Math.random() * 9000) + 1000,
    temperature: (Math.random() * 10 + 20).toFixed(2),
    humidity: (Math.random() * 100).toFixed(2),
    timestamp: new Date().toISOString(),
    status: ["active", "inactive", "warning"][Math.floor(Math.random() * 3)],
  };
  console.log("Service A: Generated data:", data);
  res.json(data);
});

// Проверка здоровья
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "Service A",
    timestamp: new Date().toISOString(),
  });
});

// Главная страница
app.get("/", (req, res) => {
  res.json({
    message: "Service A - Data Generator is running!",
    endpoints: ["/data", "/health"],
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`✅ Service A running on http://0.0.0.0:${port}`);
});
