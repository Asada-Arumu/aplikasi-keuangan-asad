import { useEffect, useState } from "react";
import api from "../api/axios";
import TransaksiForm from "../components/TransaksiForm";

const formatRupiah = (n) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n || 0);

export default function Transaksi() {
  const [list, setList] = useState([]);
  const [kategoriList, setKategoriList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const load = () => {
    api.get("/transaksi").then((res) => setList(res.data));
    api.get("/kategori").then((res) => setKategoriList(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (form) => {
    try {
      setError("");
      if (editing) {
        await api.put(`/transaksi/${editing.id}`, form);
      } else {
        await api.post("/transaksi", form);
      }
      setEditing(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Terjadi kesalahan");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus transaksi ini?")) return;
    await api.delete(`/transaksi/${id}`);
    load();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-forest-400 mb-1">
          Kelola Data
        </p>
        <h1 className="font-display text-4xl text-forest-700">Transaksi</h1>
      </div>

      {error && <p className="text-rust-500 text-sm">{error}</p>}

      {kategoriList.length === 0 ? (
        <p className="text-forest-500 text-sm bg-white/70 border border-ledger-line rounded-2xl p-5">
          Tambahkan kategori terlebih dahulu di halaman Kategori sebelum mencatat transaksi.
        </p>
      ) : (
        <TransaksiForm
          editing={editing}
          kategoriList={kategoriList}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
      )}

      <div className="bg-white/70 border border-ledger-line rounded-2xl divide-y divide-ledger-line">
        {list.length === 0 && <p className="p-5 text-forest-400 text-sm">Belum ada transaksi.</p>}
        {list.map((t) => (
          <div key={t.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium text-forest-700">
                {t.kategori?.nama}{" "}
                <span className="text-xs font-mono text-forest-400">
                  · {new Date(t.tanggal).toLocaleDateString("id-ID")}
                </span>
              </p>
              {t.keterangan && <p className="text-sm text-forest-500">{t.keterangan}</p>}
            </div>
            <div className="flex items-center gap-4">
              <span
                className={`font-mono text-sm ${
                  t.kategori?.tipe === "pemasukan" ? "text-forest-500" : "text-rust-500"
                }`}
              >
                {t.kategori?.tipe === "pemasukan" ? "+" : "-"} {formatRupiah(t.jumlah)}
              </span>
              <div className="flex gap-3 text-sm">
                <button onClick={() => setEditing(t)} className="text-forest-600 hover:underline">
                  Ubah
                </button>
                <button onClick={() => handleDelete(t.id)} className="text-rust-500 hover:underline">
                  Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
