import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  Package,
  Plus,
  Wallet,
} from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { StockBadge } from '../components/Badge';
import { formatRupiah } from '../utils/format';

export function DashboardPage() {
  const { products, categories, stats } = useInventory();

  const featuredProducts = products.filter((item) => item.featured).slice(0, 3);

  const categoryBreakdown = categories.map((cat) => {
    const items = products.filter((p) => p.categoryId === cat.id);
    const totalStock = items.reduce((sum, p) => sum + Number(p.stock || 0), 0);
    const pct = stats.totalUnits > 0 ? Math.round((totalStock / stats.totalUnits) * 100) : 0;
    return {
      ...cat,
      skuCount: items.length,
      totalStock,
      pct,
    };
  });

  const statCards = [
    {
      label: 'Total SKU Produk',
      value: stats.totalSku,
      note: `Tersebar di ${categories.length} kategori aktif`,
      icon: Package,
      accent: 'border-t-forest',
      iconBg: 'bg-forest-soft text-forest',
    },
    {
      label: 'Total Unit Stok',
      value: stats.totalUnits,
      note: 'Barang siap jual di gudang',
      icon: Boxes,
      accent: 'border-t-forest',
      iconBg: 'bg-forest-soft text-forest',
    },
    {
      label: 'Nilai Inventaris',
      value: formatRupiah(stats.totalValue),
      note: 'Berdasarkan harga jual satuan',
      icon: Wallet,
      accent: 'border-t-forest',
      iconBg: 'bg-forest-soft text-forest',
    },
    {
      label: 'Perlu Restok',
      value: stats.needRestock,
      note: `${stats.lowStockCount} stok menipis, ${stats.outOfStockCount} habis`,
      icon: AlertTriangle,
      accent: 'border-t-terracotta',
      iconBg: 'bg-terracotta-soft text-terracotta-dark',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Section */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-7 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="mb-1.5 text-xs font-bold tracking-widest text-terracotta uppercase">
            Dashboard Toko &amp; Gudang
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Katalog &amp; Inventaris Produk UMKM
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
            Pantau ringkasan stok barang dagangan, nilai inventaris, serta daftar produk
            yang perlu segera di-restok dalam satu kerangka tampilan responsif berbasis
            React dan Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/tambah-produk"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah Produk Baru</span>
          </Link>
          <Link
            to="/produk"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-sand-strong bg-surface px-4 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-forest-soft"
          >
            <span>Lihat Daftar Produk</span>
          </Link>
        </div>
      </section>

      {/* Grid KPI 4 Kolom */}
      <section
        aria-label="Ringkasan statistik inventaris"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.label}
              className={`rounded-xl border border-t-4 border-sand bg-surface p-5 shadow-xs ${card.accent}`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-bold tracking-wide text-ink-muted uppercase">
                  {card.label}
                </p>
                <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${card.iconBg}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="tabular-nums mt-2 text-2xl font-extrabold text-ink">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{card.note}</p>
            </article>
          );
        })}
      </section>

      {/* Grid Konten Utama 2 Kolom (Desktop 3 fraksi -> 2 : 1) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Produk Perlu Restok */}
        <section
          aria-labelledby="judul-restok"
          className="rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-6 lg:col-span-2"
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 id="judul-restok" className="text-lg font-bold text-ink">
                Prioritas Restok Gudang
              </h2>
              <p className="text-sm text-ink-muted">
                Produk dengan jumlah stok habis atau berada di bawah batas minimum.
              </p>
            </div>
            <Link
              to="/produk"
              className="inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline"
            >
              <span>Kelola semua</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {stats.restockItems.length === 0 ? (
            <p className="rounded-xl bg-status-ok-bg px-4 py-3 text-sm font-medium text-status-ok-text">
              Seluruh stok produk dalam kondisi aman.
            </p>
          ) : (
            <ul className="divide-y divide-sand">
              {stats.restockItems.map((item) => (
                <li
                  key={item.sku}
                  className="flex flex-col justify-between gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-12 w-16 shrink-0 rounded-lg border border-sand object-cover"
                    />
                    <div className="min-w-0">
                      <Link
                        to={`/produk/${item.sku}`}
                        className="block truncate text-sm font-bold text-ink hover:text-forest"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        <span className="font-mono font-semibold">{item.sku}</span> &bull;{' '}
                        {item.categoryName} &bull; Batas min. {item.minStock} {item.unit}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="text-left sm:text-right">
                      <p className="tabular-nums text-sm font-bold text-ink">
                        {item.stock} {item.unit}
                      </p>
                      <StockBadge stock={item.stock} minStock={item.minStock} />
                    </div>
                    <Link
                      to={`/edit-produk/${item.sku}`}
                      className="rounded-lg bg-forest-soft px-3 py-1.5 text-xs font-bold text-forest transition-colors hover:bg-forest hover:text-white"
                    >
                      Restok
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Distribusi Stok per Kategori */}
        <section
          aria-labelledby="judul-distribusi"
          className="rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-6"
        >
          <div className="mb-4 flex items-end justify-between gap-2">
            <div>
              <h2 id="judul-distribusi" className="text-lg font-bold text-ink">
                Stok per Kategori
              </h2>
              <p className="text-sm text-ink-muted">Proporsi unit barang aktif.</p>
            </div>
            <Link to="/kategori" className="text-sm font-semibold text-forest hover:underline">
              Detail
            </Link>
          </div>

          <ul className="space-y-4">
            {categoryBreakdown.map((cat) => (
              <li key={cat.id}>
                <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-semibold text-ink">{cat.name}</span>
                  <span className="tabular-nums text-xs font-medium text-ink-muted">
                    {cat.totalStock} unit ({cat.pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream-subtle">
                  <div
                    className="h-full rounded-full bg-forest transition-all"
                    style={{ width: `${Math.max(cat.pct, cat.totalStock > 0 ? 4 : 0)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Etalase Produk Unggulan (Grid 3 Kolom) */}
      <section aria-labelledby="judul-unggulan" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="judul-unggulan" className="text-xl font-bold text-ink">
              Etalase Produk Unggulan
            </h2>
            <p className="text-sm text-ink-muted">
              Pratinjau kartu katalog untuk pelanggan toko NiagaLokal.
            </p>
          </div>
          <Link
            to="/produk"
            className="inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline"
          >
            <span>Lihat seluruh tabel produk</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((item) => (
            <article
              key={item.sku}
              className="flex flex-col overflow-hidden rounded-2xl border border-sand bg-surface shadow-xs transition-shadow hover:shadow-md"
            >
              <figure className="border-b border-sand bg-cream-subtle">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-2 text-xs font-semibold text-ink-muted">
                  {item.categoryName} &bull; <span className="font-mono">{item.sku}</span>
                </figcaption>
              </figure>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="text-base font-bold text-ink">{item.name}</h3>
                <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-ink-muted">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <p className="tabular-nums text-base font-extrabold text-forest">
                    {formatRupiah(item.price)}
                  </p>
                  <StockBadge stock={item.stock} minStock={item.minStock} />
                </div>
                <Link
                  to={`/produk/${item.sku}`}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-sand-strong bg-surface px-4 py-2 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-forest-soft"
                >
                  Lihat Detail
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
