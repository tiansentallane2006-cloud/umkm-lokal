import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LayoutDashboard, Menu, Package, PlusCircle, Tags, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/produk', label: 'Daftar Produk', icon: Package },
  { to: '/tambah-produk', label: 'Tambah Produk', icon: PlusCircle },
  { to: '/kategori', label: 'Kategori', icon: Tags },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    [
      'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors',
      isActive
        ? 'bg-forest-soft text-forest'
        : 'text-ink-muted hover:bg-cream-subtle hover:text-ink',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-3 text-ink no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 rounded-lg"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="./assets/img/logo-niagalokal.svg"
            alt="Logo toko NiagaLokal"
            width="40"
            height="40"
            className="h-10 w-10 shrink-0"
          />
          <span className="flex flex-col leading-tight">
            <strong className="text-lg font-extrabold tracking-tight text-forest">
              NiagaLokal
            </strong>
            <small className="text-xs font-medium text-ink-muted">
              Katalog &amp; Inventaris UMKM
            </small>
          </span>
        </Link>

        {/* Navigasi Desktop */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={linkClasses}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Tombol Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="nav-mobile"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sand text-ink transition-colors hover:bg-cream-subtle md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Navigasi Mobile */}
      {menuOpen && (
        <nav
          id="nav-mobile"
          aria-label="Navigasi mobile"
          className="border-t border-sand bg-surface px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      [
                        'flex w-full items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors',
                        isActive
                          ? 'bg-forest-soft text-forest'
                          : 'text-ink-muted hover:bg-cream-subtle hover:text-ink',
                      ].join(' ')
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
