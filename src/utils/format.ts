const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function formatDateId(date: Date): string {
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = MONTHS_ID[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

export function formatDateIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export const CATEGORY_LABELS: Record<'puisi' | 'tulisan' | 'perjalanan', string> = {
  puisi: 'Puisi',
  tulisan: 'Tulisan',
  perjalanan: 'Perjalanan',
};
