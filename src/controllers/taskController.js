// Ana Görev — CRUD işlemleri (getAllTasks, createTask, getTaskById, updateTask, deleteTask)
// İsteğe Bağlı 1 — Gelişmiş API özellikleri (filtreleme, arama, kullanıcı bazlı listeleme, sayfalama, sıralama)

const { v4: uuidv4 } = require("uuid");
const { readTasks, writeTasks } = require("../utils/dosya");

// Ana Görev — GET /tasks — tüm görevleri listeler
// İsteğe Bağlı 1: ?status, ?priority, ?sort, ?page, ?limit parametrelerini destekler
const getAllTasks = (req, res) => {
  try {
    let tasks = readTasks(); // Ana Görev — veriyi oku
    const { status, priority, sort, page, limit } = req.query;

    // İsteğe Bağlı 1 — duruma göre filtreleme
    if (status) {
      tasks = tasks.filter((t) => t.status === status);
    }

    // İsteğe Bağlı 1 — önceliğe göre filtreleme
    if (priority) {
      tasks = tasks.filter((t) => t.priority === priority);
    }

    // İsteğe Bağlı 1 — sıralama
    if (sort) {
      tasks = tasks.sort((a, b) => {
        if (a[sort] < b[sort]) return -1;
        if (a[sort] > b[sort]) return 1;
        return 0;
      });
    }

    // İsteğe Bağlı 1 — sayfalama
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit);
    let paginationInfo = null;

    if (limitNum) {
      const startIndex = (pageNum - 1) * limitNum;
      tasks = tasks.slice(startIndex, startIndex + limitNum);
      paginationInfo = {
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(readTasks().length / limitNum),
        total: readTasks().length,
      };
    }

    // Ana Görev — tüm görevleri döndür (filtre yoksa burası yeterli)
    const response = {
      success: true,
      count: tasks.length,
      data: tasks,
    };

    if (paginationInfo) response.pagination = paginationInfo;

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

// İsteğe Bağlı 1 — GET /tasks/search?keyword= — title ve description içinde arar
const searchTasks = (req, res) => {
  try {
    const { keyword } = req.query;

    if (!keyword || keyword.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "keyword parametresi zorunludur." });
    }

    const tasks = readTasks();
    const lowerKeyword = keyword.toLowerCase();

    const results = tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(lowerKeyword) ||
        t.description.toLowerCase().includes(lowerKeyword),
    );

    res
      .status(200)
      .json({ success: true, count: results.length, data: results });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

// İsteğe Bağlı 1 — GET /tasks/assignee/:name — kullanıcıya atanan görevleri listeler
const getTasksByAssignee = (req, res) => {
  try {
    const tasks = readTasks();
    const results = tasks.filter(
      (t) => t.assignee.toLowerCase() === req.params.name.toLowerCase(),
    );

    res
      .status(200)
      .json({ success: true, count: results.length, data: results });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

// Ana Görev — POST /tasks — yeni görev oluşturur
const createTask = (req, res) => {
  try {
    const { title, description, priority, assignee } = req.body;

    const newTask = {
      id: uuidv4(),
      title: title.trim(),
      description: description.trim(),
      status: "pending",
      priority: priority || "medium",
      assignee: assignee.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const tasks = readTasks();
    tasks.push(newTask);
    writeTasks(tasks);

    res.status(201).json({
      success: true,
      message: "Görev başarıyla oluşturuldu.",
      data: newTask,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

// Ana Görev — GET /tasks/:id — id'ye göre tek görev getirir
const getTaskById = (req, res) => {
  try {
    const tasks = readTasks();
    const task = tasks.find((t) => t.id === req.params.id);

    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Görev bulunamadı." });
    }

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

// Ana Görev — PUT /tasks/:id — görevi günceller
const updateTask = (req, res) => {
  try {
    const tasks = readTasks();
    const index = tasks.findIndex((t) => t.id === req.params.id);

    if (index === -1) {
      return res
        .status(404)
        .json({ success: false, message: "Görev bulunamadı." });
    }

    const updatedTask = {
      ...tasks[index],
      ...req.body,
      id: tasks[index].id, // id değiştirilemez
      createdAt: tasks[index].createdAt, // oluşturma tarihi değiştirilemez
      updatedAt: new Date().toISOString(),
    };

    tasks[index] = updatedTask;
    writeTasks(tasks);

    res.status(200).json({
      success: true,
      message: "Görev başarıyla güncellendi.",
      data: updatedTask,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

// Ana Görev — DELETE /tasks/:id — görevi siler
const deleteTask = (req, res) => {
  try {
    const tasks = readTasks();
    const index = tasks.findIndex((t) => t.id === req.params.id);

    if (index === -1) {
      return res
        .status(404)
        .json({ success: false, message: "Görev bulunamadı." });
    }

    tasks.splice(index, 1);
    writeTasks(tasks);

    res
      .status(200)
      .json({ success: true, message: "Görev başarıyla silindi." });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sunucu hatası.",
      error: error.message,
    });
  }
};

module.exports = {
  getAllTasks,
  searchTasks,
  getTasksByAssignee,
  createTask,
  getTaskById,
  updateTask,
  deleteTask,
};
