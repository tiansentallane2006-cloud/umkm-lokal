import { HashRouter, Route, Routes } from 'react-router-dom';
import { InventoryProvider } from './context/InventoryContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { ProductListPage } from './pages/ProductListPage';
import { ProductFormPage } from './pages/ProductFormPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CategoryPage } from './pages/CategoryPage';

export default function App() {
  return (
    <HashRouter>
      <InventoryProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/produk" element={<ProductListPage />} />
            <Route path="/produk/:sku" element={<ProductDetailPage />} />
            <Route path="/tambah-produk" element={<ProductFormPage />} />
            <Route path="/edit-produk/:sku" element={<ProductFormPage />} />
            <Route path="/kategori" element={<CategoryPage />} />
            <Route path="*" element={<DashboardPage />} />
          </Routes>
        </Layout>
      </InventoryProvider>
    </HashRouter>
  );
}
