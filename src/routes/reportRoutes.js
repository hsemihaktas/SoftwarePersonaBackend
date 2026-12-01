// İsteğe Bağlı 3 — Raporlama rotaları

const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");

router.get("/completed", reportController.getCompleted); // İsteğe Bağlı 3 — tamamlanan görevler
router.get("/pending", reportController.getPending); // İsteğe Bağlı 3 — bekleyen görevler
router.get("/summary", reportController.getSummary); // İsteğe Bağlı 3 — genel sistem özeti

module.exports = router;
