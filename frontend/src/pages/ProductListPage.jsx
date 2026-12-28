import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, Plus, RotateCcw, Search, Table as TableIcon, Trash2 } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { StockBadge } from '../components/Badge';
import { formatRupiah, getStockStatus } from '../utils/format';

export function ProductListPage() {
  const { products, categories, deleteProduct } = useInventory();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [viewMode, setViewMode] = useState('table');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((item) => {
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.supplier.toLowerCase().includes(q);
      const matchCategory = !categoryFilter || item.categoryId === categoryFilter;
      const matchStatus =
        !statusFilter || getStockStatus(item.stock, item.minStock).key === statusFilter;
      return matchQuery && matchCategory && matchStatus;
    });
  }, [products, query, categoryFilter, statusFilter]);

  const totalFilteredUnits = filteredProducts.reduce(
    (sum, item) => sum + Number(item.stock || 0),
    0
  );
  const totalFilteredValue = filteredProducts.reduce(
    (sum, item) => sum + Number(item.stock || 0) * Number(item.price || 0),
    0
  );
  const restockFilteredCount = filteredProducts.filter(
    (item) => getStockStatus(item.stock, item.minStock).key !== 'tersedia'
  ).length;

  const handleReset = () => {
    setQuery('');
    setCategoryFilter('');
    setStatusFilter('');
  };

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1 text-xs font-bold tracking-widest text-terracotta uppercase">
            Data Inventaris
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Daftar Produk &amp; Stok
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Cari, saring berdasarkan kategori atau status stok, dan kelola produk toko UMKM.
          </p>
        </div>

        <Link
          to="/tambah-produk"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Produk</span>
        </Link>
      </section>

      {/* Filter & Pencarian */}
      <section
        aria-label="Filter daftar produk"
        className="rounded-2xl border border-sand bg-surface p-4 shadow-xs sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <label htmlFor="cari-produk" className="mb-1.5 block text-xs font-bold text-ink">
              Cari Nama, SKU, atau Pemasok
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                id="cari-produk"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Contoh: Kopi Gayo atau KOP-001"
                className="w-full rounded-lg border border-sand-strong bg-surface py-2 pr-3 pl-9 text-sm text-ink placeholder:text-ink-muted/70 focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-kategori" className="mb-1.5 block text-xs font-bold text-ink">
              Kategori
            </label>
            <select
              id="filter-kategori"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-lg border border-sand-strong bg-surface px-3 py-2 text-sm text-ink focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none"
            >
              <option value="">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-status" className="mb-1.5 block text-xs font-bold text-ink">
              Status Stok
            </label>
            <select
              id="filter-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-sand-strong bg-surface px-3 py-2 text-sm text-ink focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none"
            >
              <option value="">Semua Status</option>
              <option value="tersedia">Tersedia</option>
              <option value="menipis">Stok Menipis</option>
              <option value="habis">Habis</option>
            </select>
          </div>

          <div className="flex gap-2 md:col-span-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-sand bg-surface px-3 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-cream-subtle hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tabel / Grid Data */}
      <section className="rounded-2xl border border-sand bg-surface p-4 shadow-xs sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-ink">Tabel Inventaris Produk</h2>
            <p className="text-xs text-ink-muted sm:text-sm">
              Menampilkan {filteredProducts.length} dari {products.length} produk terdaftar.
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-sand bg-cream-subtle p-1">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'table'
                  ? 'bg-surface text-forest shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <TableIcon className="h-3.5 w-3.5" />
              <span>Tabel</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-surface text-forest shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Kartu</span>
            </button>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-sand-strong bg-cream px-6 py-10 text-center">
            <p className="text-sm font-semibold text-ink">
              Tidak ada produk yang cocok dengan filter pencarian.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-3 rounded-lg bg-forest px-4 py-2 text-xs font-semibold text-white hover:bg-forest-dark"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        ) : viewMode === 'table' ? (
          <div className="overflow-x-auto">
            <p className="mb-2 text-xs font-medium text-ink-muted md:hidden">
              Geser tabel ke samping untuk melihat seluruh kolom &rarr;
            </p>
            <table className="w-full min-w-[860px] border-collapse text-left text-sm">
              <caption className="caption-bottom pt-3 text-left text-xs text-ink-muted">
                Tabel inventaris produk toko NiagaLokal beserta harga, stok, nilai total, dan status ketersediaan.
              </caption>
              <thead>
                <tr className="border-b-2 border-sand-strong bg-cream-subtle text-xs font-bold tracking-wider text-ink-muted uppercase">
                  <th scope="col" className="min-w-[240px] px-3 py-3">Produk</th>
                  <th scope="col" className="px-3 py-3">SKU</th>
                  <th scope="col" className="px-3 py-3">Kategori</th>
                  <th scope="col" className="px-3 py-3 text-right">Harga Satuan</th>
                  <th scope="col" className="px-3 py-3 text-right">Stok</th>
                  <th scope="col" className="px-3 py-3 text-right">Nilai Stok</th>
                  <th scope="col" className="px-3 py-3">Status</th>
                  <th scope="col" className="px-3 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand">
                {filteredProducts.map((item) => {
                  const rowValue = Number(item.price || 0) * Number(item.stock || 0);
                  return (
                    <tr key={item.sku} className="transition-colors hover:bg-cream/60">
                      <th scope="row" className="px-3 py-3 font-semibold text-ink">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.alt}
                            className="h-10 w-14 shrink-0 rounded-md border border-sand object-cover"
                          />
                          <div className="min-w-0">
                            <Link
                              to={`/produk/${item.sku}`}
                              className="block font-semibold text-ink hover:text-forest"
                            >
                              {item.name}
                            </Link>
                            <span className="text-xs font-normal text-ink-muted">
                              {item.supplier}
                            </span>
                          </div>
                        </div>
                      </th>
                      <td className="px-3 py-3 font-mono text-xs font-semibold whitespace-nowrap text-ink">
                        {item.sku}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-ink-muted">
                        {item.categoryName}
                      </td>
                      <td className="tabular-nums px-3 py-3 text-right whitespace-nowrap text-ink">
                        {formatRupiah(item.price)}
                      </td>
                      <td className="tabular-nums px-3 py-3 text-right font-semibold whitespace-nowrap text-ink">
                        {item.stock}
                      </td>
                      <td className="tabular-nums px-3 py-3 text-right font-semibold whitespace-nowrap text-ink">
                        {formatRupiah(rowValue)}
                      </td>
                      <td className="px-3 py-3">
                        <StockBadge stock={item.stock} minStock={item.minStock} />
                      </td>
                      <td className="px-3 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            to={`/produk/${item.sku}`}
                            className="rounded-md bg-forest-soft px-2.5 py-1 text-xs font-bold text-forest hover:bg-forest hover:text-white"
                          >
                            Detail
                          </Link>
                          <Link
                            to={`/edit-produk/${item.sku}`}
                            className="rounded-md border border-sand-strong px-2.5 py-1 text-xs font-bold text-ink hover:bg-cream-subtle"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => deleteProduct(item.sku)}
                            aria-label={`Hapus ${item.name}`}
                            className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-status-empty-bg hover:text-status-empty-text"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-sand-strong bg-cream-subtle text-sm font-bold text-ink">
                  <th scope="row" colSpan={4} className="px-3 py-3">
                    Total Keseluruhan ({filteredProducts.length} SKU)
                  </th>
                  <td className="tabular-nums px-3 py-3 text-right">{totalFilteredUnits}</td>
                  <td className="tabular-nums px-3 py-3 text-right">
                    {formatRupiah(totalFilteredValue)}
                  </td>
                  <td colSpan={2} className="px-3 py-3 text-xs font-semibold text-ink-muted">
                    {restockFilteredCount} produk perlu restok
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((item) => (
              <article
                key={item.sku}
                className="flex flex-col overflow-hidden rounded-xl border border-sand bg-surface"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[4/3] w-full border-b border-sand object-cover"
                />
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-ink-muted">
                      {item.sku}
                    </span>
                    <StockBadge stock={item.stock} minStock={item.minStock} />
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-ink">{item.name}</h3>
                  <p className="text-xs text-ink-muted">{item.categoryName}</p>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="tabular-nums text-base font-extrabold text-forest">
                      {formatRupiah(item.price)}
                    </span>
                    <span className="tabular-nums text-xs font-semibold text-ink-muted">
                      Stok {item.stock} {item.unit}
                    </span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Link
                      to={`/produk/${item.sku}`}
                      className="flex-1 rounded-lg bg-forest-soft py-2 text-center text-xs font-bold text-forest hover:bg-forest hover:text-white"
                    >
                      Detail
                    </Link>
                    <Link
                      to={`/edit-produk/${item.sku}`}
                      className="flex-1 rounded-lg border border-sand-strong py-2 text-center text-xs font-bold text-ink hover:bg-cream-subtle"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
