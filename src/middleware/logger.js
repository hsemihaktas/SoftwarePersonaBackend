// Ana Görev — Temel Middleware (Logger)
// Gelen her API isteğini konsola ve logs/requests.log dosyasına kaydeder
// Kaydedilen bilgiler: zaman damgası, HTTP metodu, endpoint, durum kodu, süre

const fs = require("fs");
const path = require("path");

const logFilePath = path.join(__dirname, "../../logs/requests.log");

const logger = (req, res, next) => {
  // İstek geldiğinde zamanı kaydet
  const start = Date.now();

  // Response tamamlandığında log yaz
  res.on("finish", () => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.originalUrl;
    const statusCode = res.statusCode;
    const duration = Date.now() - start;

    const logMessage = `[${timestamp}] ${method} ${url} — ${statusCode} (${duration}ms)\n`;

    // Konsola yaz
    console.log(logMessage.trim());

    // Dosyaya yaz
    fs.appendFile(logFilePath, logMessage, (err) => {
      if (err) {
        console.error("Log dosyasına yazılamadı:", err.message);
      }
    });
  });

  next();
};

module.exports = logger;
