import { useEffect, useState } from "react";

const emptyForm = { kategoriId: "", jumlah: "", tanggal: "", keterangan: "" };

export default function TransaksiForm({ editing, kategoriList, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(
      editing
        ? {
            kategoriId: editing.kategoriId,
            jumlah: editing.jumlah,
            tanggal: editing.tanggal,
            keterangan: editing.keterangan || "",
          }
        : emptyForm
    );
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.kategoriId || !form.jumlah || !form.tanggal) return;
    onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/70 border border-ledger-line rounded-2xl p-5 space-y-4">
      <h3 className="font-display text-lg text-forest-700">
        {editing ? "Ubah Transaksi" : "Tambah Transaksi"}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-mono uppercase text-forest-400 mb-1">Kategori</label>
          <select
            value={form.kategoriId}
            onChange={(e) => setForm({ ...form, kategoriId: e.target.value })}
            className="w-full rounded-lg border border-ledger-line px-3 py-2 bg-ledger-bg focus:outline-none focus:ring-2 focus:ring-forest-400"
            required
          >
            <option value="">Pilih kategori</option>
            {kategoriList.map((k) => (
              <option key={k.id} value={k.id}>
                {k.nama} ({k.tipe})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-forest-400 mb-1">Jumlah (Rp)</label>
          <input
            type="number"
            min="0"
            value={form.jumlah}
            onChange={(e) => setForm({ ...form, jumlah: e.target.value })}
            className="w-full rounded-lg border border-ledger-line px-3 py-2 bg-ledger-bg focus:outline-none focus:ring-2 focus:ring-forest-400"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-forest-400 mb-1">Tanggal</label>
          <input
            type="date"
            value={form.tanggal}
            onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
            className="w-full rounded-lg border border-ledger-line px-3 py-2 bg-ledger-bg focus:outline-none focus:ring-2 focus:ring-forest-400"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-forest-400 mb-1">Keterangan</label>
          <input
            type="text"
            value={form.keterangan}
            onChange={(e) => setForm({ ...form, keterangan: e.target.value })}
            placeholder="Opsional"
            className="w-full rounded-lg border border-ledger-line px-3 py-2 bg-ledger-bg focus:outline-none focus:ring-2 focus:ring-forest-400"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="px-4 py-2 rounded-full bg-forest-600 text-ledger-bg text-sm font-medium hover:bg-forest-700"
        >
          {editing ? "Simpan Perubahan" : "Tambah Transaksi"}
        </button>
        {editing && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-full border border-ledger-line text-sm font-medium text-forest-600 hover:bg-forest-100"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
