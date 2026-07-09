const { Transaksi, Kategori } = require("../models");

// GET semua transaksi (include nama & tipe kategori)
exports.getAllTransaksi = async (req, res) => {
  try {
    const data = await Transaksi.findAll({
      include: { model: Kategori, as: "kategori" },
      order: [["tanggal", "DESC"]],
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET satu transaksi by id
exports.getTransaksiById = async (req, res) => {
  try {
    const transaksi = await Transaksi.findByPk(req.params.id, {
      include: { model: Kategori, as: "kategori" },
    });
    if (!transaksi) return res.status(404).json({ message: "Transaksi tidak ditemukan" });
    res.json(transaksi);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE transaksi baru
exports.createTransaksi = async (req, res) => {
  try {
    const { kategoriId, jumlah, tanggal, keterangan } = req.body;
    if (!kategoriId || !jumlah || !tanggal) {
      return res.status(400).json({ message: "kategoriId, jumlah, dan tanggal wajib diisi" });
    }

    const kategori = await Kategori.findByPk(kategoriId);
    if (!kategori) return res.status(404).json({ message: "Kategori tidak ditemukan" });

    const transaksi = await Transaksi.create({ kategoriId, jumlah, tanggal, keterangan });
    const hasil = await Transaksi.findByPk(transaksi.id, {
      include: { model: Kategori, as: "kategori" },
    });
    res.status(201).json(hasil);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE transaksi
exports.updateTransaksi = async (req, res) => {
  try {
    const transaksi = await Transaksi.findByPk(req.params.id);
    if (!transaksi) return res.status(404).json({ message: "Transaksi tidak ditemukan" });

    const { kategoriId, jumlah, tanggal, keterangan } = req.body;
    await transaksi.update({ kategoriId, jumlah, tanggal, keterangan });

    const hasil = await Transaksi.findByPk(transaksi.id, {
      include: { model: Kategori, as: "kategori" },
    });
    res.json(hasil);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE transaksi
exports.deleteTransaksi = async (req, res) => {
  try {
    const transaksi = await Transaksi.findByPk(req.params.id);
    if (!transaksi) return res.status(404).json({ message: "Transaksi tidak ditemukan" });

    await transaksi.destroy();
    res.json({ message: "Transaksi berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
