// İsteğe Bağlı 3 — Raporlama Servisleri
// Tamamlanan görevler, bekleyen görevler ve genel sistem özetini döner

const { readTasks } = require("../utils/dosya");

// İsteğe Bağlı 3 — GET /reports/completed — tamamlanan görevleri döner
const getCompleted = (req, res) => {
  try {
    const tasks = readTasks();
    const completed = tasks.filter((t) => t.status === "completed");

    res
      .status(200)
      .json({ success: true, count: completed.length, data: completed });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

// İsteğe Bağlı 3 — GET /reports/pending — bekleyen görevleri döner
const getPending = (req, res) => {
  try {
    const tasks = readTasks();
    const pending = tasks.filter((t) => t.status === "pending");

    res
      .status(200)
      .json({ success: true, count: pending.length, data: pending });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

// İsteğe Bağlı 3 — GET /reports/summary — genel sistem özetini döner
const getSummary = (req, res) => {
  try {
    const tasks = readTasks();

    const summary = {
      total: tasks.length,
      byStatus: {
        pending: tasks.filter((t) => t.status === "pending").length,
        inProgress: tasks.filter((t) => t.status === "in-progress").length,
        completed: tasks.filter((t) => t.status === "completed").length,
      },
      byPriority: {
        low: tasks.filter((t) => t.priority === "low").length,
        medium: tasks.filter((t) => t.priority === "medium").length,
        high: tasks.filter((t) => t.priority === "high").length,
      },
    };

    res.status(200).json({ success: true, data: summary });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

module.exports = { getCompleted, getPending, getSummary };
