const { Kategori, Transaksi } = require("../models");

// GET semua kategori
exports.getAllKategori = async (req, res) => {
  try {
    const data = await Kategori.findAll({ order: [["nama", "ASC"]] });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET satu kategori by id (beserta transaksinya)
exports.getKategoriById = async (req, res) => {
  try {
    const kategori = await Kategori.findByPk(req.params.id, {
      include: { model: Transaksi, as: "transaksi" },
    });
    if (!kategori) return res.status(404).json({ message: "Kategori tidak ditemukan" });
    res.json(kategori);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE kategori baru
exports.createKategori = async (req, res) => {
  try {
    const { nama, tipe } = req.body;
    if (!nama || !tipe) {
      return res.status(400).json({ message: "nama dan tipe wajib diisi" });
    }
    const kategori = await Kategori.create({ nama, tipe });
    res.status(201).json(kategori);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE kategori
exports.updateKategori = async (req, res) => {
  try {
    const kategori = await Kategori.findByPk(req.params.id);
    if (!kategori) return res.status(404).json({ message: "Kategori tidak ditemukan" });

    const { nama, tipe } = req.body;
    await kategori.update({ nama, tipe });
    res.json(kategori);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE kategori
exports.deleteKategori = async (req, res) => {
  try {
    const kategori = await Kategori.findByPk(req.params.id);
    if (!kategori) return res.status(404).json({ message: "Kategori tidak ditemukan" });

    await kategori.destroy();
    res.json({ message: "Kategori berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
