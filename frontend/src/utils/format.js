export function formatRupiah(value) {
  const num = Number(value) || 0;
  return 'Rp' + num.toLocaleString('id-ID');
}

export function getStockStatus(stock, minStock = 10) {
  if (stock <= 0) {
    return {
      key: 'habis',
      label: 'Habis',
      className: 'bg-status-empty-bg text-status-empty-text border-status-empty-border',
    };
  }
  if (stock <= minStock) {
    return {
      key: 'menipis',
      label: 'Stok Menipis',
      className: 'bg-status-low-bg text-status-low-text border-status-low-border',
    };
  }
  return {
    key: 'tersedia',
    label: 'Tersedia',
    className: 'bg-status-ok-bg text-status-ok-text border-status-ok-border',
  };
}

export function formatTanggalIndo(isoDate) {
  if (!isoDate) return '-';
  const date = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
