// Yardımcı fonksiyonlar — JSON dosyası okuma/yazma işlemleri
// Her controller buradan import eder, tekrar yazılmaz

const fs = require("fs");
const path = require("path");

const dataFilePath = path.join(__dirname, "../../data/tasks.json");

// tasks.json dosyasını okur, dosya yoksa boş dizi döner
const readTasks = () => {
  if (!fs.existsSync(dataFilePath)) return [];
  const data = fs.readFileSync(dataFilePath, "utf-8");
  return JSON.parse(data);
};

// tasks.json dosyasına yazar
const writeTasks = (tasks) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(tasks, null, 2), "utf-8");
};

module.exports = { readTasks, writeTasks };
