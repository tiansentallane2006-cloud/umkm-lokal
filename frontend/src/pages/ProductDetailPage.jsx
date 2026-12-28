import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Edit3 } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { Badge, StockBadge } from '../components/Badge';
import { formatRupiah, formatTanggalIndo } from '../utils/format';

export function ProductDetailPage() {
  const { sku } = useParams();
  const { products } = useInventory();

  const product =
    products.find((item) => item.sku.toUpperCase() === (sku || '').toUpperCase()) ||
    products[0];

  if (!product) {
    return (
      <div className="rounded-2xl border border-sand bg-surface p-8 text-center">
        <h1 className="text-xl font-bold text-ink">Produk tidak ditemukan</h1>
        <Link to="/produk" className="mt-4 inline-block text-sm font-semibold text-forest underline">
          Kembali ke daftar produk
        </Link>
      </div>
    );
  }

  const margin = Number(product.price || 0) - Number(product.costPrice || 0);
  const marginPct =
    Number(product.price) > 0 ? Math.round((margin / Number(product.price)) * 100) : 0;

  const related = products.filter((item) => item.sku !== product.sku).slice(0, 3);

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
        <Link to="/produk" className="hover:text-forest hover:underline">
          Daftar Produk
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <Link to="/kategori" className="hover:text-forest hover:underline">
          {product.categoryName}
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <span className="font-semibold text-ink">{product.name}</span>
      </nav>

      {/* Hero Detail */}
      <article className="grid grid-cols-1 gap-6 rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-6 lg:grid-cols-12">
        <figure className="overflow-hidden rounded-xl border border-sand bg-cream-subtle lg:col-span-5">
          <img
            src={product.image}
            alt={product.alt}
            className="aspect-[4/3] w-full object-cover"
          />
          <figcaption className="px-4 py-2.5 text-center text-xs font-medium text-ink-muted">
            Ilustrasi {product.name} (SKU: {product.sku})
          </figcaption>
        </figure>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <StockBadge stock={product.stock} minStock={product.minStock} />
              <Badge variant="neutral">{product.categoryName}</Badge>
              {product.featured && <Badge variant="accent">Produk Unggulan</Badge>}
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-1 text-xs text-ink-muted">
              Kode SKU: <strong className="font-mono text-ink">{product.sku}</strong> &bull;
              Diperbarui {formatTanggalIndo(product.updatedAt)}
            </p>

            <p className="tabular-nums mt-4 text-3xl font-extrabold text-forest">
              {formatRupiah(product.price)}{' '}
              <span className="text-sm font-medium text-ink-muted">/ {product.unit}</span>
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{product.description}</p>

            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-sand bg-cream/60 p-3">
                <dt className="text-[11px] font-bold tracking-wide text-ink-muted uppercase">
                  Stok Tersedia
                </dt>
                <dd className="tabular-nums mt-0.5 text-sm font-bold text-ink">
                  {product.stock} {product.unit}
                </dd>
              </div>
              <div className="rounded-xl border border-sand bg-cream/60 p-3">
                <dt className="text-[11px] font-bold tracking-wide text-ink-muted uppercase">
                  Batas Min.
                </dt>
                <dd className="tabular-nums mt-0.5 text-sm font-bold text-ink">
                  {product.minStock} {product.unit}
                </dd>
              </div>
              <div className="rounded-xl border border-sand bg-cream/60 p-3">
                <dt className="text-[11px] font-bold tracking-wide text-ink-muted uppercase">
                  Harga Modal
                </dt>
                <dd className="tabular-nums mt-0.5 text-sm font-bold text-ink">
                  {formatRupiah(product.costPrice)}
                </dd>
              </div>
              <div className="rounded-xl border border-sand bg-cream/60 p-3">
                <dt className="text-[11px] font-bold tracking-wide text-ink-muted uppercase">
                  Margin Kotor
                </dt>
                <dd className="tabular-nums mt-0.5 text-sm font-bold text-forest">
                  {marginPct}%
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/edit-produk/${product.sku}`}
              className="inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit Data Produk</span>
            </Link>
            <Link
              to="/produk"
              className="inline-flex items-center gap-2 rounded-lg border border-sand-strong bg-surface px-4 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest-soft"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Daftar</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Grid Spesifikasi & Pemasok */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-ink">Spesifikasi &amp; Informasi Produk</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <tbody className="divide-y divide-sand">
                <tr>
                  <th className="w-1/3 py-2.5 pr-4 font-semibold text-ink-muted">Nama Pemasok</th>
                  <td className="py-2.5 text-ink">
                    {product.supplier}
                    {product.supplierRegion ? ` (${product.supplierRegion})` : ''}
                  </td>
                </tr>
                <tr>
                  <th className="py-2.5 pr-4 font-semibold text-ink-muted">Berat Bersih</th>
                  <td className="py-2.5 text-ink">{product.weightGram} gram</td>
                </tr>
                <tr>
                  <th className="py-2.5 pr-4 font-semibold text-ink-muted">Kemasan</th>
                  <td className="py-2.5 text-ink">{product.packaging || 'Kemasan standar UMKM'}</td>
                </tr>
                <tr>
                  <th className="py-2.5 pr-4 font-semibold text-ink-muted">Sertifikasi</th>
                  <td className="py-2.5 text-ink">{product.certification || 'Terdaftar lokal'}</td>
                </tr>
                <tr>
                  <th className="py-2.5 pr-4 font-semibold text-ink-muted">Masa Simpan</th>
                  <td className="py-2.5 text-ink">{product.shelfLife || 'Simpan di tempat sejuk dan kering'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold text-ink">Catatan Gudang &amp; Pemasok</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Pemesanan ulang dilakukan saat stok mencapai batas minimum {product.minStock}{' '}
            {product.unit}.
          </p>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="font-semibold text-ink">Lokasi Rak</dt>
              <dd className="text-ink-muted">{product.rack || 'Rak A — Gudang Utama'}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Kontak Pemasok</dt>
              <dd className="text-forest">{product.supplierEmail || 'mitra@niagalokal.example'}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Minimal Order (MOQ)</dt>
              <dd className="text-ink-muted">{product.moq || '10 unit per pengiriman'}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Riwayat Mutasi Stok */}
      <section className="rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-6">
        <h2 className="text-lg font-bold text-ink">Riwayat Mutasi Stok</h2>
        <p className="text-sm text-ink-muted">
          Catatan keluar-masuk barang terbaru untuk SKU {product.sku}.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-sand-strong bg-cream-subtle text-xs font-bold tracking-wider text-ink-muted uppercase">
                <th className="px-3 py-2.5">Tanggal</th>
                <th className="px-3 py-2.5">Jenis Mutasi</th>
                <th className="px-3 py-2.5 text-right">Jumlah</th>
                <th className="px-3 py-2.5 text-right">Sisa Stok</th>
                <th className="px-3 py-2.5">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {(product.mutations || []).map((log, idx) => (
                <tr key={idx}>
                  <td className="px-3 py-2.5 whitespace-nowrap text-ink-muted">
                    {formatTanggalIndo(log.date)}
                  </td>
                  <td className="px-3 py-2.5">
                    <Badge
                      variant={
                        log.type === 'Masuk'
                          ? 'success'
                          : log.type === 'Keluar'
                            ? 'danger'
                            : 'neutral'
                      }
                    >
                      {log.type}
                    </Badge>
                  </td>
                  <td className="tabular-nums px-3 py-2.5 text-right font-semibold text-ink">
                    {log.qty > 0 && log.type === 'Masuk' ? `+${log.qty}` : log.qty}
                  </td>
                  <td className="tabular-nums px-3 py-2.5 text-right font-semibold text-ink">
                    {log.balance}
                  </td>
                  <td className="px-3 py-2.5 text-ink-muted">{log.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Produk Terkait */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-ink">Produk Lainnya di Toko</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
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
                <span className="font-mono text-xs text-ink-muted">
                  {item.categoryName} &bull; {item.sku}
                </span>
                <h3 className="mt-1 text-base font-bold text-ink">{item.name}</h3>
                <p className="tabular-nums mt-2 text-sm font-extrabold text-forest">
                  {formatRupiah(item.price)}
                </p>
                <Link
                  to={`/produk/${item.sku}`}
                  className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-sand-strong py-2 text-xs font-bold text-forest hover:bg-forest-soft"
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
