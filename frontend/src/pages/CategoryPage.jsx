import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Plus } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';

export function CategoryPage() {
  const { categories, products, addCategory } = useInventory();
  const [name, setName] = useState('');
  const [prefix, setPrefix] = useState('');
  const [rack, setRack] = useState('Rak A — Kering & Sejuk');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !prefix.trim()) {
      setError('Nama kategori dan prefix SKU wajib diisi.');
      return;
    }
    addCategory({ name, prefix, rack, description });
    setName('');
    setPrefix('');
    setDescription('');
    setError('');
  };

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-muted">
        <Link to="/" className="hover:text-forest hover:underline">
          Dashboard
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <span className="font-semibold text-ink">Kategori &amp; Pemasok</span>
      </nav>

      <section>
        <p className="mb-1 text-xs font-bold tracking-widest text-terracotta uppercase">
          Struktur Katalog
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Kategori Produk &amp; Mitra Pemasok
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Kelompokkan barang dagangan berdasarkan kategori agar pencarian dan restok lebih
          terstruktur.
        </p>
      </section>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-ink">Daftar Kategori Aktif</h2>
          <p className="text-sm text-ink-muted">
            Total {categories.length} kategori terdaftar pada sistem inventaris.
          </p>

          <div className="mt-4 overflow-x-auto">
            <p className="mb-2 text-xs font-medium text-ink-muted md:hidden">
              Geser tabel ke samping untuk melihat seluruh kolom &rarr;
            </p>
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-sand-strong bg-cream-subtle text-xs font-bold tracking-wider text-ink-muted uppercase">
                  <th className="px-3 py-3">Nama Kategori</th>
                  <th className="px-3 py-3">Prefix SKU</th>
                  <th className="px-3 py-3 text-right">Jumlah SKU</th>
                  <th className="px-3 py-3">Lokasi Rak</th>
                  <th className="px-3 py-3">Mitra Utama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand">
                {categories.map((cat) => {
                  const count = products.filter((p) => p.categoryId === cat.id).length;
                  return (
                    <tr key={cat.id} className="hover:bg-cream/60">
                      <th scope="row" className="px-3 py-3 font-semibold text-ink">
                        {cat.name}
                      </th>
                      <td className="px-3 py-3 font-mono text-xs font-semibold text-ink">
                        {cat.prefix}
                      </td>
                      <td className="tabular-nums px-3 py-3 text-right font-semibold text-ink">
                        {count}
                      </td>
                      <td className="px-3 py-3 text-ink-muted">{cat.rack}</td>
                      <td className="px-3 py-3 text-ink-muted">{cat.partner}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-sand-strong bg-cream-subtle font-bold text-ink">
                  <th scope="row" colSpan={2} className="px-3 py-3">
                    Total SKU Terdaftar
                  </th>
                  <td className="tabular-nums px-3 py-3 text-right">{products.length}</td>
                  <td colSpan={2} className="px-3 py-3 text-xs font-semibold text-ink-muted">
                    {categories.length} mitra UMKM aktif
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        <aside className="rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold text-ink">Tambah Kategori Baru</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="nama-kategori-baru" className="mb-1.5 block text-sm font-semibold text-ink">
                Nama Kategori <span className="text-status-empty-text">*</span>
              </label>
              <input
                type="text"
                id="nama-kategori-baru"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Perawatan Alami"
                className="w-full rounded-lg border border-sand-strong bg-surface px-3 py-2 text-sm text-ink focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prefix-sku" className="mb-1.5 block text-sm font-semibold text-ink">
                Prefix Kode SKU <span className="text-status-empty-text">*</span>
              </label>
              <input
                type="text"
                id="prefix-sku"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                maxLength={5}
                placeholder="Contoh: PRW"
                className="w-full rounded-lg border border-sand-strong bg-surface px-3 py-2 font-mono text-sm uppercase text-ink placeholder:normal-case focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="lokasi-rak" className="mb-1.5 block text-sm font-semibold text-ink">
                Lokasi Rak Gudang
              </label>
              <select
                id="lokasi-rak"
                value={rack}
                onChange={(e) => setRack(e.target.value)}
                className="w-full rounded-lg border border-sand-strong bg-surface px-3 py-2 text-sm text-ink focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none"
              >
                <option value="Rak A — Kering & Sejuk">Rak A — Kering &amp; Sejuk</option>
                <option value="Rak B — Camilan">Rak B — Camilan</option>
                <option value="Rak C — Botol Kaca">Rak C — Botol Kaca</option>
                <option value="Rak D — Non-Pangan / Kriya">Rak D — Non-Pangan / Kriya</option>
              </select>
            </div>

            <div>
              <label htmlFor="ket-kategori" className="mb-1.5 block text-sm font-semibold text-ink">
                Keterangan
              </label>
              <textarea
                id="ket-kategori"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Catatan singkat jenis produk..."
                className="w-full rounded-lg border border-sand-strong bg-surface px-3 py-2 text-sm text-ink focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none"
              />
            </div>

            {error && <p className="text-xs font-medium text-status-empty-text">{error}</p>}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
            >
              <Plus className="h-4 w-4" />
              <span>Simpan Kategori</span>
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
