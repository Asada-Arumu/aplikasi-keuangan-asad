const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Kategori = sequelize.define(
  "Kategori",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nama: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    tipe: {
      type: DataTypes.ENUM("pemasukan", "pengeluaran"),
      allowNull: false,
    },
  },
  {
    tableName: "kategori",
    timestamps: true,
  }
);

module.exports = Kategori;
