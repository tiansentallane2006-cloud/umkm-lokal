import { createContext, useContext, useMemo, useState } from 'react';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../data/inventoryData';

const InventoryContext = createContext(null);

export function InventoryProvider({ children }) {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [toast, setToast] = useState(null);

  const showToast = (message, tone = 'success') => {
    setToast({ message, tone, id: Date.now() });
    window.setTimeout(() => {
      setToast((current) => (current && Date.now() - current.id >= 3400 ? null : current));
    }, 3500);
  };

  const addProduct = (productData) => {
    const category = categories.find((cat) => cat.id === productData.categoryId);
    const newProduct = {
      ...productData,
      sku: productData.sku.trim().toUpperCase(),
      categoryName: category ? category.name : 'Lainnya',
      image: productData.image || './assets/img/kopi-gayo.svg',
      alt: productData.alt || `Foto produk ${productData.name}`,
      updatedAt: productData.updatedAt || new Date().toISOString().slice(0, 10),
      mutations: [
        {
          date: productData.updatedAt || new Date().toISOString().slice(0, 10),
          type: 'Saldo Awal',
          qty: Number(productData.stock) || 0,
          balance: Number(productData.stock) || 0,
          note: 'Penambahan produk baru melalui formulir frontend.',
        },
      ],
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Produk "${newProduct.name}" (${newProduct.sku}) berhasil ditambahkan.`);
    return newProduct;
  };

  const updateProduct = (sku, productData) => {
    const category = categories.find((cat) => cat.id === productData.categoryId);
    setProducts((prev) =>
      prev.map((item) =>
        item.sku === sku
          ? {
              ...item,
              ...productData,
              sku: item.sku,
              categoryName: category ? category.name : item.categoryName,
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : item
      )
    );
    showToast(`Perubahan pada produk "${productData.name}" berhasil disimpan.`);
  };

  const deleteProduct = (sku) => {
    const target = products.find((p) => p.sku === sku);
    setProducts((prev) => prev.filter((item) => item.sku !== sku));
    if (target) {
      showToast(`Produk "${target.name}" dihapus dari daftar sementara.`, 'info');
    }
  };

  const addCategory = (categoryData) => {
    const slug = categoryData.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const newCategory = {
      id: slug || `kat-${Date.now()}`,
      name: categoryData.name.trim(),
      prefix: categoryData.prefix.trim().toUpperCase(),
      rack: categoryData.rack,
      partner: categoryData.partner?.trim() || 'Mitra Lokal Baru',
      description: categoryData.description?.trim() || 'Kategori produk UMKM baru.',
    };
    setCategories((prev) => [...prev, newCategory]);
    showToast(`Kategori "${newCategory.name}" berhasil ditambahkan.`);
    return newCategory;
  };

  const stats = useMemo(() => {
    const totalSku = products.length;
    const totalUnits = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);
    const totalValue = products.reduce(
      (sum, p) => sum + Number(p.stock || 0) * Number(p.price || 0),
      0
    );
    const lowStockItems = products.filter((p) => p.stock > 0 && p.stock <= (p.minStock ?? 10));
    const outOfStockItems = products.filter((p) => p.stock <= 0);
    const needRestock = lowStockItems.length + outOfStockItems.length;

    return {
      totalSku,
      totalUnits,
      totalValue,
      lowStockCount: lowStockItems.length,
      outOfStockCount: outOfStockItems.length,
      needRestock,
      restockItems: [...outOfStockItems, ...lowStockItems],
    };
  }, [products]);

  const value = {
    products,
    categories,
    stats,
    toast,
    dismissToast: () => setToast(null),
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
  };

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory() {
  const ctx = useContext(InventoryContext);
  if (!ctx) {
    throw new Error('useInventory harus digunakan di dalam InventoryProvider.');
  }
  return ctx;
}
