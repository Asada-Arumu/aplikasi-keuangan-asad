import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `px-4 py-2 rounded-full text-sm font-medium transition-colors ${
    isActive
      ? "bg-forest-600 text-ledger-bg"
      : "text-forest-700 hover:bg-forest-100"
  }`;

export default function Navbar() {
  return (
    <header className="border-b border-ledger-line bg-ledger-bg/90 backdrop-blur sticky top-0 z-10 no-ledger-lines">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="font-display italic text-2xl text-forest-700">Buku Kas</span>
          <span className="font-mono text-xs text-forest-400 uppercase tracking-widest">
            Personal Ledger
          </span>
        </div>
        <nav className="flex gap-2">
          <NavLink to="/" end className={linkClass}>
            Ringkasan
          </NavLink>
          <NavLink to="/transaksi" className={linkClass}>
            Transaksi
          </NavLink>
          <NavLink to="/kategori" className={linkClass}>
            Kategori
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
