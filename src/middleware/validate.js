// İsteğe Bağlı 2 — Validation Middleware
// Geçersiz ya da eksik veri geldiğinde 400 Bad Request döner

const VALID_PRIORITIES = ["low", "medium", "high"];
const VALID_STATUSES = ["pending", "in-progress", "completed"];

// POST /tasks için zorunlu alan kontrolü
const validateCreateTask = (req, res, next) => {
  const { title, description, priority, assignee } = req.body;
  const errors = [];

  if (!title || typeof title !== "string" || title.trim() === "") {
    errors.push("title alanı zorunludur ve metin olmalıdır.");
  }

  if (
    !description ||
    typeof description !== "string" ||
    description.trim() === ""
  ) {
    errors.push("description alanı zorunludur ve metin olmalıdır.");
  }

  if (priority && !VALID_PRIORITIES.includes(priority)) {
    errors.push(
      `priority şu değerlerden biri olmalıdır: ${VALID_PRIORITIES.join(", ")}.`,
    );
  }

  if (!assignee || typeof assignee !== "string" || assignee.trim() === "") {
    errors.push("assignee alanı zorunludur ve metin olmalıdır.");
  }

  if (errors.length > 0) {
    return res
      .status(400)
      .json({ success: false, message: "Geçersiz veya eksik veri.", errors });
  }

  next();
};

// PUT /tasks/:id için gönderilen alanların kontrolü
const validateUpdateTask = (req, res, next) => {
  const { title, description, priority, status, assignee } = req.body;
  const errors = [];

  if (
    title !== undefined &&
    (typeof title !== "string" || title.trim() === "")
  ) {
    errors.push("title metin olmalıdır ve boş bırakılamaz.");
  }

  if (
    description !== undefined &&
    (typeof description !== "string" || description.trim() === "")
  ) {
    errors.push("description metin olmalıdır ve boş bırakılamaz.");
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    errors.push(
      `priority şu değerlerden biri olmalıdır: ${VALID_PRIORITIES.join(", ")}.`,
    );
  }

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    errors.push(
      `status şu değerlerden biri olmalıdır: ${VALID_STATUSES.join(", ")}.`,
    );
  }

  if (
    assignee !== undefined &&
    (typeof assignee !== "string" || assignee.trim() === "")
  ) {
    errors.push("assignee metin olmalıdır ve boş bırakılamaz.");
  }

  if (errors.length > 0) {
    return res
      .status(400)
      .json({ success: false, message: "Geçersiz veri.", errors });
  }

  next();
};

module.exports = { validateCreateTask, validateUpdateTask };
