import { useEffect, useState } from "react";
import api from "../api/axios";
import KategoriForm from "../components/KategoriForm";

export default function Kategori() {
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const load = () => api.get("/kategori").then((res) => setList(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (form) => {
    try {
      setError("");
      if (editing) {
        await api.put(`/kategori/${editing.id}`, form);
      } else {
        await api.post("/kategori", form);
      }
      setEditing(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Terjadi kesalahan");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus kategori ini? Transaksi terkait akan ikut terhapus.")) return;
    await api.delete(`/kategori/${id}`);
    load();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-forest-400 mb-1">
          Kelola Data
        </p>
        <h1 className="font-display text-4xl text-forest-700">Kategori</h1>
      </div>

      {error && <p className="text-rust-500 text-sm">{error}</p>}

      <KategoriForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />

      <div className="bg-white/70 border border-ledger-line rounded-2xl divide-y divide-ledger-line">
        {list.length === 0 && (
          <p className="p-5 text-forest-400 text-sm">Belum ada kategori.</p>
        )}
        {list.map((k) => (
          <div key={k.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium text-forest-700">{k.nama}</p>
              <span
                className={`text-xs font-mono uppercase ${
                  k.tipe === "pemasukan" ? "text-forest-500" : "text-rust-500"
                }`}
              >
                {k.tipe}
              </span>
            </div>
            <div className="flex gap-3 text-sm">
              <button onClick={() => setEditing(k)} className="text-forest-600 hover:underline">
                Ubah
              </button>
              <button onClick={() => handleDelete(k.id)} className="text-rust-500 hover:underline">
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
