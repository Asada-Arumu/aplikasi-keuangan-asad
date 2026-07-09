import { useEffect, useState } from "react";

const emptyForm = { nama: "", tipe: "pengeluaran" };

export default function KategoriForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(editing ? { nama: editing.nama, tipe: editing.tipe } : emptyForm);
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nama.trim()) return;
    onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/70 border border-ledger-line rounded-2xl p-5 space-y-4">
      <h3 className="font-display text-lg text-forest-700">
        {editing ? "Ubah Kategori" : "Tambah Kategori"}
      </h3>

      <div>
        <label className="block text-xs font-mono uppercase text-forest-400 mb-1">Nama Kategori</label>
        <input
          type="text"
          value={form.nama}
          onChange={(e) => setForm({ ...form, nama: e.target.value })}
          placeholder="Contoh: Gaji, Makan, Transportasi"
          className="w-full rounded-lg border border-ledger-line px-3 py-2 bg-ledger-bg focus:outline-none focus:ring-2 focus:ring-forest-400"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase text-forest-400 mb-1">Tipe</label>
        <select
          value={form.tipe}
          onChange={(e) => setForm({ ...form, tipe: e.target.value })}
          className="w-full rounded-lg border border-ledger-line px-3 py-2 bg-ledger-bg focus:outline-none focus:ring-2 focus:ring-forest-400"
        >
          <option value="pemasukan">Pemasukan</option>
          <option value="pengeluaran">Pengeluaran</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="px-4 py-2 rounded-full bg-forest-600 text-ledger-bg text-sm font-medium hover:bg-forest-700"
        >
          {editing ? "Simpan Perubahan" : "Tambah Kategori"}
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
