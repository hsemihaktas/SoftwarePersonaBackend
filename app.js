// Aşama 2 — Backend Altyapısı
// Express uygulaması, middleware ve route bağlantıları burada kurulur

const express = require("express");
const logger = require("./src/middleware/logger");
const taskRoutes = require("./src/routes/taskRoutes");
const reportRoutes = require("./src/routes/reportRoutes");

const app = express();

// JSON body parser
app.use(express.json());

// Ana Görev — logger middleware, gelen her isteği kaydeder
app.use(logger);

app.use("/tasks", taskRoutes); // Ana Görev + İsteğe Bağlı 1 + İsteğe Bağlı 2
app.use("/reports", reportRoutes); // İsteğe Bağlı 3

// 404 — tanımsız endpoint
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Endpoint bulunamadı." });
});

module.exports = app;
