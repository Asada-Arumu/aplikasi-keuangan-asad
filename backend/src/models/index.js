const Kategori = require("./Kategori");
const Transaksi = require("./Transaksi");

// Relasi: 1 Kategori punya banyak Transaksi
Kategori.hasMany(Transaksi, {
  foreignKey: "kategoriId",
  as: "transaksi",
  onDelete: "CASCADE",
});
Transaksi.belongsTo(Kategori, {
  foreignKey: "kategoriId",
  as: "kategori",
});

module.exports = { Kategori, Transaksi };
