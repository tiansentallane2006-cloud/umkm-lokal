import { getStockStatus } from '../utils/format';

export function StockBadge({ stock, minStock = 10 }) {
  const status = getStockStatus(stock, minStock);
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold whitespace-nowrap ${status.className}`}
    >
      {status.label}
    </span>
  );
}

export function Badge({ children, variant = 'neutral' }) {
  const styles = {
    neutral: 'bg-cream-subtle text-ink-muted border-sand',
    accent: 'bg-terracotta-soft text-terracotta-dark border-[#e9c6b0]',
    success: 'bg-status-ok-bg text-status-ok-text border-status-ok-border',
    warning: 'bg-status-low-bg text-status-low-text border-status-low-border',
    danger: 'bg-status-empty-bg text-status-empty-text border-status-empty-border',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold whitespace-nowrap ${styles[variant] || styles.neutral}`}
    >
      {children}
    </span>
  );
}
