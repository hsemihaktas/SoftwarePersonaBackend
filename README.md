# TASKFLOW

Görev ve Proje Yönetim Sistemi REST API'si.
Node.js ve Express.js ile geliştirilmiştir. Veriler `tasks.json` dosyasında saklanır.

---

## Gereksinimler

- Node.js v18 veya üzeri
- npm

---

## Kurulum

```bash
# 1. Repoyu klonla
git clone https://github.com/hsemihaktas/SoftwarePersonaBackend.git
cd SoftwarePersonaBackend

# 2. Bağımlılıkları kur
npm install

# 3. Sunucuyu başlat
node server.js

# veya npm ile
npm start

# veya dosya değişikliklerini otomatik algılamak için
node --watch server.js
```

Sunucu çalıştıktan sonra terminalde şu mesajı görürsün:

```
TASKFLOW sunucusu çalışıyor → http://localhost:3000
```

---

## Veri Modeli

Her görev aşağıdaki alanlardan oluşur:

| Alan          | Tip    | Açıklama                                     |
| ------------- | ------ | -------------------------------------------- |
| `id`          | string | Otomatik oluşturulan benzersiz kimlik (UUID) |
| `title`       | string | Görevin başlığı                              |
| `description` | string | Görevin açıklaması                           |
| `status`      | string | `pending` / `in-progress` / `completed`      |
| `priority`    | string | `low` / `medium` / `high`                    |
| `assignee`    | string | Görevi üstlenen kişinin adı                  |
| `createdAt`   | string | Oluşturulma tarihi (ISO 8601)                |
| `updatedAt`   | string | Son güncelleme tarihi (ISO 8601)             |

---

## API Endpoint'leri

### Ana Görev — CRUD

| Method   | URL          | Açıklama              |
| -------- | ------------ | --------------------- |
| `GET`    | `/tasks`     | Tüm görevleri listele |
| `POST`   | `/tasks`     | Yeni görev oluştur    |
| `GET`    | `/tasks/:id` | Tek görev getir       |
| `PUT`    | `/tasks/:id` | Görevi güncelle       |
| `DELETE` | `/tasks/:id` | Görevi sil            |

### İsteğe Bağlı 1 — Gelişmiş API Özellikleri

| Method | URL                             | Açıklama                 |
| ------ | ------------------------------- | ------------------------ |
| `GET`  | `/tasks?status=pending`         | Duruma göre filtrele     |
| `GET`  | `/tasks?priority=high`          | Önceliğe göre filtrele   |
| `GET`  | `/tasks?sort=createdAt`         | Alana göre sırala        |
| `GET`  | `/tasks?page=1&limit=10`        | Sayfalama                |
| `GET`  | `/tasks/search?keyword=backend` | Başlık ve açıklamada ara |
| `GET`  | `/tasks/assignee/:name`         | Kullanıcıya göre listele |

### İsteğe Bağlı 3 — Raporlama

| Method | URL                  | Açıklama            |
| ------ | -------------------- | ------------------- |
| `GET`  | `/reports/completed` | Tamamlanan görevler |
| `GET`  | `/reports/pending`   | Bekleyen görevler   |
| `GET`  | `/reports/summary`   | Genel sistem özeti  |

---

## Kullanım Örnekleri

### Yeni görev oluşturma

```
POST http://localhost:3000/tasks
Content-Type: application/json
```

```json
{
  "title": "Login sayfası yap",
  "description": "Kullanıcı girişi için form ve API bağlantısı yazılacak.",
  "priority": "high",
  "assignee": "Ahmet"
}
```

Yanıt `201 Created`:

```json
{
  "success": true,
  "message": "Görev başarıyla oluşturuldu.",
  "data": {
    "id": "a1b2c3d4-...",
    "title": "Login sayfası yap",
    "status": "pending",
    "priority": "high",
    "assignee": "Ahmet",
    "createdAt": "2026-11-12T10:00:00.000Z",
    "updatedAt": "2026-11-12T10:00:00.000Z"
  }
}
```

### Görevi güncelleme

```
PUT http://localhost:3000/tasks/:id
Content-Type: application/json
```

```json
{
  "status": "completed"
}
```

### Bulunamayan kayıt

```json
{
  "success": false,
  "message": "Görev bulunamadı."
}
```

### Eksik veri gönderilirse (İsteğe Bağlı 2 — Validation)

```json
{
  "success": false,
  "message": "Geçersiz veya eksik veri.",
  "errors": ["title alanı zorunludur ve metin olmalıdır."]
}
```

---

## Log Sistemi

Her API isteği otomatik olarak hem terminale hem de `logs/requests.log` dosyasına kaydedilir.

```
[2026-11-12T10:00:00.000Z] POST /tasks — 201 (10ms)
[2026-11-12T10:01:00.000Z] GET /tasks — 200 (2ms)
[2026-11-12T10:02:00.000Z] GET /tasks/abc123 — 404 (1ms)
```

---

## Proje Yapısı

```
taskflow/
├── src/
│   ├── controllers/
│   │   ├── taskController.js    CRUD + İsteğe Bağlı 1
│   │   └── reportController.js  İsteğe Bağlı 3
│   ├── routes/
│   │   ├── taskRoutes.js        Görev endpoint'leri
│   │   └── reportRoutes.js      Raporlama endpoint'leri
│   ├── middleware/
│   │   ├── logger.js            Ana Görev — istek loglama
│   │   └── validate.js          İsteğe Bağlı 2 — veri doğrulama
│   └── utils/
│       └── dosya.js             JSON dosya okuma/yazma yardımcısı
├── data/
│   └── tasks.json               Veri saklama
├── logs/
│   └── requests.log             Log dosyası
├── docs/
│   ├── proje-tanitim.pdf        Proje tanıtım dokümanı
│   └── screenshots/             Postman test ekran görüntüleri (SS-01 – SS-17)
├── app.js
├── server.js
└── package.json
```

---

## Dokümantasyon ve Postman Testleri

- **Proje Tanıtım Dokümanı:** [docs/proje-tanitim.pdf](docs/proje-tanitim.pdf)
- **Postman Test Ekran Görüntüleri:** [docs/screenshots/](docs/screenshots/) (`SS-01`–`SS-05` temel CRUD, `SS-06`–`SS-11` filtreleme/arama/sayfalama/sıralama, `SS-12`–`SS-14` validation & `404`, `SS-15`–`SS-17` raporlama)

---

## Kullanılan Teknolojiler

| Paket      | Versiyon | Açıklama             |
| ---------- | -------- | -------------------- |
| Node.js    | v18+     | Çalışma ortamı       |
| Express.js | 5.x      | Web framework        |
| uuid       | 14.x     | Benzersiz ID üretimi |
