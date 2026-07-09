const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Transaksi = sequelize.define(
  "Transaksi",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    kategoriId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "kategori_id",
    },
    jumlah: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    tanggal: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    keterangan: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "transaksi",
    timestamps: true,
  }
);

module.exports = Transaksi;
