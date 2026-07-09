const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./src/config/db");
require("./src/models"); // load relasi model

const kategoriRoutes = require("./src/routes/kategoriRoutes");
const transaksiRoutes = require("./src/routes/transaksiRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API Catatan Keuangan Pribadi aktif" });
});

app.use("/api/kategori", kategoriRoutes);
app.use("/api/transaksi", transaksiRoutes);
app.use("/api/dashboard", dashboardRoutes);

const PORT = process.env.PORT || 5000;

// sync: true akan otomatis membuat tabel di database sesuai model di atas
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database tersambung & tabel siap.");
    app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Gagal konek ke database:", err.message);
  });
