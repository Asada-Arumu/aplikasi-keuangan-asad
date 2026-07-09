const { Transaksi, Kategori } = require("../models");
const { Op, fn, col } = require("sequelize");

// Ringkasan total pemasukan, pengeluaran, saldo + breakdown per kategori
exports.getSummary = async (req, res) => {
  try {
    const transaksi = await Transaksi.findAll({
      include: { model: Kategori, as: "kategori" },
    });

    let totalPemasukan = 0;
    let totalPengeluaran = 0;
    const perKategori = {};

    transaksi.forEach((t) => {
      const jumlah = parseFloat(t.jumlah);
      const tipe = t.kategori?.tipe;
      const namaKategori = t.kategori?.nama || "Tidak diketahui";

      if (tipe === "pemasukan") totalPemasukan += jumlah;
      if (tipe === "pengeluaran") totalPengeluaran += jumlah;

      if (!perKategori[namaKategori]) {
        perKategori[namaKategori] = { nama: namaKategori, tipe, total: 0 };
      }
      perKategori[namaKategori].total += jumlah;
    });

    res.json({
      totalPemasukan,
      totalPengeluaran,
      saldo: totalPemasukan - totalPengeluaran,
      perKategori: Object.values(perKategori),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
