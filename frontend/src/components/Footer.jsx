import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-sand bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:px-6 md:flex-row md:text-left">
        <div>
          <p className="text-sm font-semibold text-ink">
            <span className="text-forest">NiagaLokal</span> &mdash; Katalog &amp; Inventaris Produk UMKM
          </p>
          <p className="text-xs text-ink-muted">
            &copy; 2026 NiagaLokal. Kerangka Frontend React + Tailwind CSS (Tugas Perkuliahan).
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-ink-muted">
            <li>
              <Link to="/" className="hover:text-forest">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/produk" className="hover:text-forest">
                Daftar Produk
              </Link>
            </li>
            <li>
              <Link to="/tambah-produk" className="hover:text-forest">
                Tambah Produk
              </Link>
            </li>
            <li>
              <Link to="/kategori" className="hover:text-forest">
                Kategori
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
