import { CheckCircle2, Info, X } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useInventory } from '../context/InventoryContext';

export function Layout({ children }) {
  const { toast, dismissToast } = useInventory();

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <Navbar />

      {toast && (
        <div className="fixed right-4 bottom-4 z-50 max-w-sm">
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-sand-strong bg-surface px-4 py-3 text-sm shadow-lg"
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-status-ok-text" />
            ) : (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
            )}
            <p className="flex-1 font-medium text-ink">{toast.message}</p>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Tutup notifikasi"
              className="rounded p-0.5 text-ink-muted hover:bg-cream-subtle hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <main id="konten-utama" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>

      <Footer />
    </div>
  );
}
