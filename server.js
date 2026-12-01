// Aşama 2 — Backend Altyapısı
// Sunucuyu başlatır ve belirtilen portu dinler

const app = require("./app");

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`TASKFLOW sunucusu çalışıyor → http://localhost:${PORT}`);
});
