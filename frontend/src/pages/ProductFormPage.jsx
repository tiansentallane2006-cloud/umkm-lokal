import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, ImagePlus, Info, Save } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';

const EMPTY_FORM = {
  name: '',
  sku: '',
  categoryId: '',
  supplier: '',
  price: '',
  costPrice: '',
  weightGram: '',
  stock: '0',
  minStock: '10',
  unit: 'pack',
  status: 'aktif',
  labels: ['halal'],
  description: '',
  alt: '',
  updatedAt: new Date().toISOString().slice(0, 10),
  image: '',
};

export function ProductFormPage() {
  const { sku: editingSku } = useParams();
  const isEditMode = Boolean(editingSku);
  const navigate = useNavigate();
  const { products, categories, addProduct, updateProduct } = useInventory();

  const existingProduct = isEditMode
    ? products.find((item) => item.sku.toUpperCase() === editingSku.toUpperCase())
    : null;

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    if (existingProduct) {
      setForm({
        name: existingProduct.name,
        sku: existingProduct.sku,
        categoryId: existingProduct.categoryId,
        supplier: existingProduct.supplier || '',
        price: String(existingProduct.price ?? ''),
        costPrice: String(existingProduct.costPrice ?? ''),
        weightGram: String(existingProduct.weightGram ?? ''),
        stock: String(existingProduct.stock ?? 0),
        minStock: String(existingProduct.minStock ?? 10),
        unit: existingProduct.unit || 'pack',
        status: existingProduct.status || 'aktif',
        labels: existingProduct.labels || [],
        description: existingProduct.description || '',
        alt: existingProduct.alt || '',
        updatedAt: existingProduct.updatedAt || new Date().toISOString().slice(0, 10),
        image: existingProduct.image || '',
      });
      setPreviewUrl(existingProduct.image || '');
    } else {
      setForm(EMPTY_FORM);
      setPreviewUrl('');
    }
    setErrors({});
  }, [existingProduct, editingSku]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleToggleLabel = (labelValue) => {
    setForm((prev) => {
      const exists = prev.labels.includes(labelValue);
      return {
        ...prev,
        labels: exists
          ? prev.labels.filter((item) => item !== labelValue)
          : [...prev.labels, labelValue],
      };
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      setPreviewUrl(result);
      setForm((prev) => ({ ...prev, image: result }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Nama produk wajib diisi.';
    if (!/^[A-Za-z]{3}-[0-9]{3}$/.test(form.sku.trim())) {
      nextErrors.sku = 'Gunakan format 3 huruf, tanda hubung, dan 3 angka (contoh: KOP-007).';
    } else if (
      !isEditMode &&
      products.some((p) => p.sku.toUpperCase() === form.sku.trim().toUpperCase())
    ) {
      nextErrors.sku = 'Kode SKU sudah terdaftar. Gunakan kode lain.';
    }
    if (!form.categoryId) nextErrors.categoryId = 'Pilih salah satu kategori produk.';
    if (Number(form.price) < 500) nextErrors.price = 'Harga jual minimal Rp500.';
    if (Number(form.weightGram) < 1) nextErrors.weightGram = 'Berat bersih wajib lebih dari 0 gram.';
    if (form.stock === '' || Number(form.stock) < 0) {
      nextErrors.stock = 'Jumlah stok tidak boleh negatif.';
    }
    if (!form.description.trim()) nextErrors.description = 'Deskripsi produk wajib diisi.';
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: form.name.trim(),
      sku: form.sku.trim().toUpperCase(),
      categoryId: form.categoryId,
      supplier: form.supplier.trim() || 'Mitra UMKM Lokal',
      price: Number(form.price),
      costPrice: Number(form.costPrice || 0),
      weightGram: Number(form.weightGram),
      stock: Number(form.stock),
      minStock: Number(form.minStock || 10),
      unit: form.unit,
      status: form.status,
      labels: form.labels,
      featured: form.labels.includes('unggulan'),
      description: form.description.trim(),
      alt: form.alt.trim() || `Foto produk ${form.name.trim()}`,
      updatedAt: form.updatedAt,
      image: form.image || './assets/img/kopi-gayo.svg',
    };

    if (isEditMode && existingProduct) {
      updateProduct(existingProduct.sku, payload);
    } else {
      addProduct(payload);
    }
    navigate('/produk');
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setPreviewUrl('');
    setErrors({});
  };

  const inputClass = (field) =>
    [
      'w-full rounded-lg border bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:ring-2 focus:outline-none',
      errors[field]
        ? 'border-status-empty-text focus:border-status-empty-text focus:ring-status-empty-text/20'
        : 'border-sand-strong focus:border-forest focus:ring-forest/20',
    ].join(' ');

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-muted">
        <Link to="/produk" className="hover:text-forest hover:underline">
          Daftar Produk
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <span className="font-semibold text-ink">
          {isEditMode ? `Edit ${editingSku}` : 'Tambah Produk Baru'}
        </span>
      </nav>

      {/* Hero */}
      <section>
        <p className="mb-1 text-xs font-bold tracking-widest text-terracotta uppercase">
          Manajemen Data Produk
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {isEditMode ? `Edit Produk: ${existingProduct?.name || editingSku}` : 'Formulir Tambah Produk Baru'}
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Lengkapi informasi produk di bawah ini. Kolom bertanda bintang (
          <span className="font-bold text-status-empty-text">*</span>) wajib diisi sebelum
          menyimpan.
        </p>
      </section>

      {/* Layout 2 Kolom */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <article className="rounded-2xl border border-sand bg-surface p-5 shadow-xs sm:p-6 lg:col-span-2">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Fieldset 1 */}
            <fieldset className="rounded-xl border border-sand bg-cream/40 p-4 sm:p-5">
              <legend className="px-2 text-sm font-bold text-forest">
                1. Identitas Produk
              </legend>

              <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="nama-produk" className="mb-1.5 block text-sm font-semibold text-ink">
                    Nama Produk <span className="text-status-empty-text">*</span>
                  </label>
                  <input
                    type="text"
                    id="nama-produk"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Contoh: Teh Hijau Celup 50g"
                    className={inputClass('name')}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-status-empty-text">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="kode-sku" className="mb-1.5 block text-sm font-semibold text-ink">
                    Kode SKU <span className="text-status-empty-text">*</span>
                  </label>
                  <input
                    type="text"
                    id="kode-sku"
                    name="sku"
                    value={form.sku}
                    onChange={handleChange}
                    disabled={isEditMode}
                    placeholder="Contoh: KOP-007"
                    className={`${inputClass('sku')} font-mono uppercase placeholder:normal-case disabled:bg-cream-subtle disabled:text-ink-muted`}
                  />
                  <p className="mt-1 text-xs text-ink-muted">
                    {errors.sku ? (
                      <span className="font-medium text-status-empty-text">{errors.sku}</span>
                    ) : (
                      'Format: 3 huruf kategori, tanda hubung, lalu 3 angka.'
                    )}
                  </p>
                </div>

                <div>
                  <label htmlFor="kategori-produk" className="mb-1.5 block text-sm font-semibold text-ink">
                    Kategori <span className="text-status-empty-text">*</span>
                  </label>
                  <select
                    id="kategori-produk"
                    name="categoryId"
                    value={form.categoryId}
                    onChange={handleChange}
                    className={inputClass('categoryId')}
                  >
                    <option value="">-- Pilih kategori produk --</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  {errors.categoryId && (
                    <p className="mt-1 text-xs font-medium text-status-empty-text">
                      {errors.categoryId}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="pemasok-produk" className="mb-1.5 block text-sm font-semibold text-ink">
                    Pemasok / Produsen UMKM
                  </label>
                  <input
                    type="text"
                    id="pemasok-produk"
                    name="supplier"
                    value={form.supplier}
                    onChange={handleChange}
                    placeholder="Contoh: Koperasi Tani Gayo Mandiri"
                    className={inputClass('supplier')}
                  />
                </div>
              </div>
            </fieldset>

            {/* Fieldset 2 */}
            <fieldset className="rounded-xl border border-sand bg-cream/40 p-4 sm:p-5">
              <legend className="px-2 text-sm font-bold text-forest">
                2. Harga, Stok &amp; Dimensi
              </legend>

              <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="harga-jual" className="mb-1.5 block text-sm font-semibold text-ink">
                    Harga Jual (Rp) <span className="text-status-empty-text">*</span>
                  </label>
                  <input
                    type="number"
                    id="harga-jual"
                    name="price"
                    min="500"
                    step="500"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="65000"
                    className={inputClass('price')}
                  />
                  {errors.price && (
                    <p className="mt-1 text-xs font-medium text-status-empty-text">{errors.price}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="harga-modal" className="mb-1.5 block text-sm font-semibold text-ink">
                    Harga Modal (Rp)
                  </label>
                  <input
                    type="number"
                    id="harga-modal"
                    name="costPrice"
                    min="0"
                    step="500"
                    value={form.costPrice}
                    onChange={handleChange}
                    placeholder="45000"
                    className={inputClass('costPrice')}
                  />
                </div>

                <div>
                  <label htmlFor="berat-gram" className="mb-1.5 block text-sm font-semibold text-ink">
                    Berat Bersih (g) <span className="text-status-empty-text">*</span>
                  </label>
                  <input
                    type="number"
                    id="berat-gram"
                    name="weightGram"
                    min="1"
                    value={form.weightGram}
                    onChange={handleChange}
                    placeholder="250"
                    className={inputClass('weightGram')}
                  />
                  {errors.weightGram && (
                    <p className="mt-1 text-xs font-medium text-status-empty-text">
                      {errors.weightGram}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="jumlah-stok" className="mb-1.5 block text-sm font-semibold text-ink">
                    Jumlah Stok <span className="text-status-empty-text">*</span>
                  </label>
                  <input
                    type="number"
                    id="jumlah-stok"
                    name="stock"
                    min="0"
                    value={form.stock}
                    onChange={handleChange}
                    className={inputClass('stock')}
                  />
                  {errors.stock && (
                    <p className="mt-1 text-xs font-medium text-status-empty-text">{errors.stock}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="stok-minimum" className="mb-1.5 block text-sm font-semibold text-ink">
                    Batas Stok Minimum
                  </label>
                  <input
                    type="number"
                    id="stok-minimum"
                    name="minStock"
                    min="0"
                    value={form.minStock}
                    onChange={handleChange}
                    className={inputClass('minStock')}
                  />
                </div>

                <div>
                  <label htmlFor="satuan-produk" className="mb-1.5 block text-sm font-semibold text-ink">
                    Satuan Unit
                  </label>
                  <select
                    id="satuan-produk"
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                    className={inputClass('unit')}
                  >
                    <option value="pcs">Pcs / Buah</option>
                    <option value="pack">Pack / Pouch</option>
                    <option value="botol">Botol / Toples</option>
                    <option value="lembar">Lembar / Kain</option>
                  </select>
                </div>
              </div>
            </fieldset>

            {/* Fieldset 3 */}
            <fieldset className="rounded-xl border border-sand bg-cream/40 p-4 sm:p-5">
              <legend className="px-2 text-sm font-bold text-forest">
                3. Status Penjualan &amp; Atribut
              </legend>

              <div className="mt-2 space-y-4">
                <div>
                  <p className="mb-2 text-sm font-semibold text-ink">Status Ketersediaan</p>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { value: 'aktif', label: 'Aktif (Tampil di katalog)' },
                      { value: 'draf', label: 'Draf (Simpan sementara)' },
                      { value: 'arsip', label: 'Arsip (Tidak dijual)' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                          form.status === opt.value
                            ? 'border-forest bg-forest-soft text-forest'
                            : 'border-sand bg-surface text-ink hover:bg-cream-subtle'
                        }`}
                      >
                        <input
                          type="radio"
                          name="status"
                          value={opt.value}
                          checked={form.status === opt.value}
                          onChange={handleChange}
                          className="accent-forest"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-semibold text-ink">Label Tambahan</p>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { value: 'unggulan', label: 'Produk Unggulan' },
                      { value: 'halal', label: 'Bersertifikat Halal' },
                      { value: 'bpom', label: 'Izin PIRT / BPOM' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                          form.labels.includes(opt.value)
                            ? 'border-forest bg-forest-soft text-forest'
                            : 'border-sand bg-surface text-ink hover:bg-cream-subtle'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={form.labels.includes(opt.value)}
                          onChange={() => handleToggleLabel(opt.value)}
                          className="accent-forest"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </fieldset>

            {/* Fieldset 4 */}
            <fieldset className="rounded-xl border border-sand bg-cream/40 p-4 sm:p-5">
              <legend className="px-2 text-sm font-bold text-forest">
                4. Deskripsi &amp; Foto Produk
              </legend>

              <div className="mt-2 space-y-4">
                <div>
                  <label htmlFor="deskripsi-produk" className="mb-1.5 block text-sm font-semibold text-ink">
                    Deskripsi Lengkap Produk <span className="text-status-empty-text">*</span>
                  </label>
                  <textarea
                    id="deskripsi-produk"
                    name="description"
                    rows={4}
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Jelaskan bahan baku, asal produksi, keunggulan rasa/kualitas, serta cara penyimpanan produk..."
                    className={inputClass('description')}
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs font-medium text-status-empty-text">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="foto-produk" className="mb-1.5 block text-sm font-semibold text-ink">
                      Unggah Foto Produk
                    </label>
                    <label
                      htmlFor="foto-produk"
                      className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-sand-strong bg-surface px-4 py-5 text-center transition-colors hover:border-forest hover:bg-forest-soft/40"
                    >
                      <ImagePlus className="mb-1.5 h-6 w-6 text-forest" />
                      <span className="text-xs font-semibold text-ink">
                        Pilih file JPG, PNG, WebP, atau SVG
                      </span>
                      <span className="mt-0.5 text-[11px] text-ink-muted">
                        Pratinjau langsung di sisi browser
                      </span>
                      <input
                        id="foto-produk"
                        type="file"
                        accept="image/png, image/jpeg, image/webp, image/svg+xml"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="flex items-center justify-center overflow-hidden rounded-xl border border-sand bg-cream-subtle p-2">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt={form.alt || 'Pratinjau foto produk'}
                        className="max-h-32 rounded-lg object-contain"
                      />
                    ) : (
                      <p className="px-3 text-center text-xs text-ink-muted">
                        Belum ada foto dipilih (akan menggunakan ilustrasi default).
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="alt-foto" className="mb-1.5 block text-sm font-semibold text-ink">
                      Teks Alternatif Foto (Alt Text)
                    </label>
                    <input
                      type="text"
                      id="alt-foto"
                      name="alt"
                      value={form.alt}
                      onChange={handleChange}
                      placeholder="Contoh: Kemasan pouch Teh Hijau Celup"
                      className={inputClass('alt')}
                    />
                  </div>

                  <div>
                    <label htmlFor="tanggal-masuk" className="mb-1.5 block text-sm font-semibold text-ink">
                      Tanggal Masuk Gudang
                    </label>
                    <input
                      type="date"
                      id="tanggal-masuk"
                      name="updatedAt"
                      value={form.updatedAt}
                      onChange={handleChange}
                      className={inputClass('updatedAt')}
                    />
                  </div>
                </div>
              </div>
            </fieldset>

            {/* Tombol Aksi */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
              >
                <Save className="h-4 w-4" />
                <span>{isEditMode ? 'Simpan Perubahan' : 'Simpan Data Produk'}</span>
              </button>

              {!isEditMode && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-sand bg-surface px-4 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:bg-cream-subtle hover:text-ink"
                >
                  Kosongkan Form
                </button>
              )}

              <Link
                to="/produk"
                className="rounded-lg border border-sand-strong bg-surface px-4 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest-soft"
              >
                Batal &amp; Kembali
              </Link>
            </div>
          </form>
        </article>

        {/* Aside Panduan */}
        <aside className="space-y-4">
          <section className="rounded-2xl border border-sand bg-surface p-5 shadow-xs">
            <h2 className="text-base font-bold text-ink">Panduan Penulisan SKU</h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Gunakan awalan kode kategori yang konsisten agar stok mudah dicari saat transaksi:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted marker:text-terracotta">
              <li>
                <strong className="font-mono text-ink">KOP-xxx</strong> &mdash; Kopi &amp; Minuman
              </li>
              <li>
                <strong className="font-mono text-ink">KRP-xxx</strong> &mdash; Makanan Ringan
              </li>
              <li>
                <strong className="font-mono text-ink">MDU-xxx</strong> &mdash; Herbal &amp; Madu
              </li>
              <li>
                <strong className="font-mono text-ink">SMB-xxx</strong> &mdash; Bumbu &amp; Sambal
              </li>
              <li>
                <strong className="font-mono text-ink">BTK / TAS-xxx</strong> &mdash; Fesyen &amp; Kriya
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-status-ok-border bg-forest-soft p-5">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
              <div>
                <h2 className="text-base font-bold text-forest">Catatan Tahap React Dasar</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Data yang ditambahkan pada formulir ini disimpan sementara di state React
                  (tanpa backend/database) dan langsung terlihat pada halaman Daftar Produk
                  serta Dashboard selama sesi berjalan.
                </p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
