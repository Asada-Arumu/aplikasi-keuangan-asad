import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import api from "../api/axios";

const formatRupiah = (n) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n || 0);

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/dashboard/summary")
      .then((res) => setSummary(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-forest-600 font-mono">Memuat ringkasan...</p>;
  if (!summary) return <p>Gagal memuat data.</p>;

  const chartData = summary.perKategori.map((k) => ({
    nama: k.nama,
    total: k.total,
    tipe: k.tipe,
  }));

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-forest-400 mb-1">
          Ringkasan Keuangan
        </p>
        <h1 className="font-display text-4xl text-forest-700">Bagaimana kondisi kasmu?</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard label="Pemasukan" value={summary.totalPemasukan} tone="forest" />
        <SummaryCard label="Pengeluaran" value={summary.totalPengeluaran} tone="rust" />
        <SummaryCard label="Saldo" value={summary.saldo} tone="gold" />
      </div>

      <div className="bg-white/70 border border-ledger-line rounded-2xl p-6">
        <h2 className="font-display text-xl text-forest-700 mb-4">Total per Kategori</h2>
        {chartData.length === 0 ? (
          <p className="text-forest-400 text-sm">
            Belum ada transaksi. Tambahkan transaksi pertamamu di halaman Transaksi.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <XAxis dataKey="nama" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(v) => `${v / 1000}k`} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => formatRupiah(v)} />
              <Bar dataKey="total" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.tipe === "pemasukan" ? "#3E7A54" : "#B4553F"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

function SummaryCard({ label, value, tone }) {
  const toneClass = {
    forest: "text-forest-600",
    rust: "text-rust-500",
    gold: "text-gold-500",
  }[tone];

  return (
    <div className="bg-white/70 border border-ledger-line rounded-2xl p-5">
      <p className="font-mono text-xs uppercase tracking-widest text-forest-400">{label}</p>
      <p className={`font-display text-3xl mt-2 ${toneClass}`}>{formatRupiah(value)}</p>
    </div>
  );
}
