// Ana Görev — CRUD rotaları
// İsteğe Bağlı 1 — gelişmiş endpoint'ler (arama, kullanıcı bazlı listeleme, filtreleme, sayfalama, sıralama)
// İsteğe Bağlı 2 — validation middleware POST ve PUT rotalarına bağlı

const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const {
  validateCreateTask,
  validateUpdateTask,
} = require("../middleware/validate");

// NOT: /search ve /assignee/:name, /:id'den önce tanımlanmalı
// aksi hâlde Express bu isimleri ID olarak yorumlar

// İsteğe Bağlı 1 — görev arama
router.get("/search", taskController.searchTasks);

// İsteğe Bağlı 1 — kullanıcıya göre listeleme
router.get("/assignee/:name", taskController.getTasksByAssignee);

router.get("/", taskController.getAllTasks); // Ana Görev — tüm görevleri listele
router.post("/", validateCreateTask, taskController.createTask); // Ana Görev + İsteğe Bağlı 2 — yeni görev oluştur
router.get("/:id", taskController.getTaskById); // Ana Görev — tek görev getir
router.put("/:id", validateUpdateTask, taskController.updateTask); // Ana Görev + İsteğe Bağlı 2 — güncelle
router.delete("/:id", taskController.deleteTask); // Ana Görev — görevi sil

module.exports = router;
