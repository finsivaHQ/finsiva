export interface FxCurrencyMeta {
  code: string;
  name: string;
  symbol: string;
  rateFromUsd: number; // Bundled offline fallback rate
}

// Reference mid-market fallback rates vs 1 USD (updated automatically in-browser from open.er-api.com)
export const FX_CURRENCIES: FxCurrencyMeta[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', rateFromUsd: 1 },
  { code: 'EUR', name: 'Euro', symbol: '€', rateFromUsd: 0.9299 },
  { code: 'GBP', name: 'British Pound', symbol: '£', rateFromUsd: 0.785 },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', rateFromUsd: 92.273 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rateFromUsd: 154.5 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', rateFromUsd: 1.39 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rateFromUsd: 1.54 },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', rateFromUsd: 1.34 },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', rateFromUsd: 7.78 },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF ', rateFromUsd: 0.88 },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', rateFromUsd: 7.24 },
  { code: 'AED', name: 'UAE Dirham', symbol: 'AED ', rateFromUsd: 3.6725 },
  { code: 'SAR', name: 'Saudi Riyal', symbol: 'SAR ', rateFromUsd: 3.75 },
  { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM ', rateFromUsd: 4.46 },
  { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp ', rateFromUsd: 15850 },
  { code: 'PKR', name: 'Pakistani Rupee', symbol: 'Rs ', rateFromUsd: 278.5 },
  { code: 'PHP', name: 'Philippine Peso', symbol: '₱', rateFromUsd: 58.6 },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', rateFromUsd: 1.69 },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', rateFromUsd: 1395 },
  { code: 'THB', name: 'Thai Baht', symbol: '฿', rateFromUsd: 34.4 },
  { code: 'TWD', name: 'New Taiwan Dollar', symbol: 'NT$', rateFromUsd: 32.4 },
  { code: 'MXN', name: 'Mexican Peso', symbol: 'MX$', rateFromUsd: 20.1 },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', rateFromUsd: 5.78 },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R ', rateFromUsd: 18.1 },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', rateFromUsd: 34.5 },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr ', rateFromUsd: 10.75 },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr ', rateFromUsd: 11.05 },
  { code: 'DKK', name: 'Danish Krone', symbol: 'kr ', rateFromUsd: 6.94 },
  { code: 'PLN', name: 'Polish Zloty', symbol: 'zł ', rateFromUsd: 4.06 },
  { code: 'VND', name: 'Vietnamese Dong', symbol: '₫', rateFromUsd: 25380 },
];

export const FX_STORAGE_KEY = 'finsiva_fx_usd_rates_v1';
export const FX_CACHE_TTL_MS = 4 * 60 * 60 * 1000;

export function buildDefaultRateMap(): Record<string, number> {
  const m: Record<string, number> = {};
  for (const c of FX_CURRENCIES) m[c.code] = c.rateFromUsd;
  return m;
}

export interface FxConversionResult {
  amount: number;
  fromCode: string;
  toCode: string;
  midMarketUnitRate: number;
  inverseUnitRate: number;
  midMarketTotal: number;
  feeAmount: number;
  netReceived: number;
}

export function convertFx(
  amount: number,
  fromCode: string,
  toCode: string,
  markupPct: number,
  ratesVsUsd: Record<string, number>
): FxConversionResult {
  const rFrom = ratesVsUsd[fromCode] || 1;
  const rTo = ratesVsUsd[toCode] || 1;
  const unitRate = rTo / rFrom;
  const invRate = rFrom / rTo;
  const safeAmt = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  const safeMarkup = Number.isFinite(markupPct) ? Math.max(0, Math.min(25, markupPct)) : 0;
  const midMarketTotal = safeAmt * unitRate;
  const feeAmount = midMarketTotal * (safeMarkup / 100);
  const netReceived = midMarketTotal - feeAmount;
  return {
    amount: safeAmt,
    fromCode,
    toCode,
    midMarketUnitRate: unitRate,
    inverseUnitRate: invRate,
    midMarketTotal,
    feeAmount,
    netReceived,
  };
}

export function formatFxValue(val: number, code: string): string {
  const decimals = ['JPY', 'KRW', 'IDR', 'VND'].includes(code) ? 0 : 2;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number.isFinite(val) ? val : 0);
}
