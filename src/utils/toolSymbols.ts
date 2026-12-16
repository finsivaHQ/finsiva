export type SymbolKey =
  | 'invoice'
  | 'receipt'
  | 'quote'
  | 'bill'
  | 'expense'
  | 'timesheet'
  | 'po'
  | 'proforma'
  | 'credit-note'
  | 'packing-slip'
  | 'cheque'
  | 'margin'
  | 'markup'
  | 'break-even'
  | 'revenue'
  | 'commission'
  | 'freelance'
  | 'salary'
  | 'roi'
  | 'funnel'
  | 'ctr'
  | 'cpm'
  | 'cpc'
  | 'compound'
  | 'simple-int'
  | 'loan'
  | 'mortgage'
  | 'sip'
  | 'cagr'
  | 'inflation'
  | 'rule72'
  | 'discount'
  | 'unit-price'
  | 'tip'
  | 'calendar'
  | 'zakat'
  | 'pdf-excel'
  | 'data-sync'
  | 'report-pdf'
  | 'income-tax'
  | 'payroll'
  | 'corporate'
  | 'cap-gains'
  | 'gst-vat'
  | 'property'
  | 'estate'
  | 'credits'
  | 'refund'
  | 'vehicle'
  | 'retirement'
  | 'knowledge'
  | 'globe'
  | 'invoice-extract'
  | 'credit-card'
  | 'fx-currency'
  | 'paypal-fee'
  | 'amortization'
  | 'savings'
  | 'payment';

export const TOOL_SYMBOL_PATHS: Record<SymbolKey, string> = {
  invoice:
    '<path d="M6 3h9l4 4v14l-2.5-1.5L14 21l-2.5-1.5L9 21l-3-1.5V3z" fill="currentColor" fill-opacity="0.11" stroke="none"/><path d="M6 3h9l4 4v14l-2.5-1.5L14 21l-2.5-1.5L9 21l-3-1.5V3z"/><path d="M15 3v4h4"/><path d="M9.5 11.5h5"/><path d="M9.5 15h3.5"/><path d="M9.5 8h2"/>',
  receipt:
    '<path d="M5 3h14v18l-2.3-1.5L14.5 21 12 19.5 9.5 21l-2.2-1.5L5 21V3z" fill="currentColor" fill-opacity="0.11" stroke="none"/><path d="M5 3h14v18l-2.3-1.5L14.5 21 12 19.5 9.5 21l-2.2-1.5L5 21V3z"/><path d="M9 8.5l2 2 4-4"/><path d="M8.5 14.5h7"/>',
  quote:
    '<rect x="4" y="3" width="16" height="18" rx="2.5" fill="currentColor" fill-opacity="0.11" stroke="none"/><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8.5 8h7"/><path d="M8.5 12h7"/><path d="M8.5 16h3.5"/><circle cx="15.5" cy="15.5" r="1.5"/>',
  bill:
    '<rect x="5" y="4" width="14" height="16" rx="2" fill="currentColor" fill-opacity="0.11" stroke="none"/><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6"/><path d="M9 13h6"/><path d="M9 17h3"/><circle cx="14.5" cy="17" r="0.6" fill="currentColor"/>',
  expense:
    '<path d="M9 3h6l1 2h3v16H5V5h3l1-2z" fill="currentColor" fill-opacity="0.11" stroke="none"/><path d="M9 3h6v3H9V3z"/><path d="M9 5H6a1 1 0 00-1 1v14a1 1 0 001 1h12a1 1 0 001-1V6a1 1 0 00-1-1h-3"/><path d="M8.5 11.5h7"/><path d="M8.5 15.5h5"/>',
  timesheet:
    '<path d="M5 3h9l4 4v13a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1z" fill="currentColor" fill-opacity="0.1" stroke="none"/><path d="M14 3H5a1 1 0 00-1 1v16a1 1 0 001 1h6"/><path d="M14 3l4 4v3"/><circle cx="16.5" cy="16.5" r="4.5"/><path d="M16.5 14.3v2.2l1.5 1"/><path d="M8 9h4"/><path d="M8 13h2"/>',
  po:
    '<rect x="4" y="4" width="16" height="16" rx="2" fill="currentColor" fill-opacity="0.11" stroke="none"/><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h1.5l1.5 5h6l1-3.5H10"/><circle cx="11.5" cy="17" r="1"/><circle cx="16" cy="17" r="1"/>',
  proforma:
    '<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.1" stroke="none"/><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.5 9.5h17"/><path d="M3.5 14.5h17"/>',
  'credit-note':
    '<rect x="4" y="4" width="16" height="16" rx="2.5" fill="currentColor" fill-opacity="0.1" stroke="none"/><rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M9 10h6"/><path d="M11 8l-2 2 2 2"/><path d="M9 15h6"/>',
  'packing-slip':
    '<path d="M12 3l8 4.2v9.6L12 21l-8-4.2V7.2L12 3z" fill="currentColor" fill-opacity="0.12" stroke="none"/><path d="M12 3l8 4.2v9.6L12 21l-8-4.2V7.2L12 3z"/><path d="M4 7.2L12 11.5l8-4.3"/><path d="M12 11.5V21"/><path d="M8 5.1l8 4.2"/>',
  cheque:
    '<rect x="2.5" y="6" width="19" height="12" rx="2" fill="currentColor" fill-opacity="0.11" stroke="none"/><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h8"/><path d="M6 14h5"/><path d="M14.5 14l2.5-2.5 1.2 1.2L15.7 15.2H14.5V14z"/>',
  margin:
    '<circle cx="7.5" cy="7.5" r="2.2" fill="currentColor" fill-opacity="0.18"/><circle cx="16.5" cy="16.5" r="2.2" fill="currentColor" fill-opacity="0.18"/><path d="M18 6L6 18"/><rect x="3" y="3" width="18" height="18" rx="3" stroke-opacity="0.28"/>',
  markup:
    '<path d="M4 18h16" stroke-opacity="0.35"/><rect x="5" y="11" width="5" height="7" rx="1" fill="currentColor" fill-opacity="0.14"/><rect x="13" y="6" width="6" height="12" rx="1"/><path d="M16 9v3M14.5 10.5h3"/>',
  'break-even':
    '<path d="M4 19V5" stroke-opacity="0.4"/><path d="M4 19h16" stroke-opacity="0.4"/><path d="M6 17L19 6"/><path d="M6 11l13 3"/><circle cx="12" cy="12.2" r="2" fill="currentColor" fill-opacity="0.25"/>',
  revenue:
    '<rect x="4" y="13" width="3.5" height="6" rx="0.8" fill="currentColor" fill-opacity="0.14"/><rect x="10.2" y="9.5" width="3.5" height="9.5" rx="0.8" fill="currentColor" fill-opacity="0.18"/><rect x="16.5" y="5.5" width="3.5" height="13.5" rx="0.8"/><path d="M4 9l5.5-3.5L13.5 7.5 19.5 3"/><path d="M16.5 3h3v3"/>',
  commission:
    '<circle cx="9" cy="15" r="4" fill="currentColor" fill-opacity="0.13"/><circle cx="9" cy="15" r="4"/><path d="M13.5 11.5L19 6"/><circle cx="17" cy="15.5" r="1.5"/><path d="M15.5 7.5H19V11"/>',
  freelance:
    '<rect x="3" y="7" width="18" height="13" rx="2.5" fill="currentColor" fill-opacity="0.11" stroke="none"/><rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5a1.5 1.5 0 011.5-1.5h4A1.5 1.5 0 0115.5 5v2"/><path d="M3 12h18"/><path d="M12 11v2.5"/>',
  salary:
    '<rect x="3" y="6" width="18" height="12" rx="2" fill="currentColor" fill-opacity="0.11" stroke="none"/><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6.5 9.5v5"/><path d="M17.5 9.5v5"/>',
  roi:
    '<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.1" stroke="none"/><path d="M20 12a8 8 0 10-2.5 5.8"/><path d="M20 7v5h-5"/><path d="M12 8.5v7"/><path d="M9.8 10.5c0-1 1-1.5 2.2-1.5s2.2.5 2.2 1.4c0 1.8-4.4 1.2-4.4 3 0 .9 1 1.5 2.2 1.5s2.2-.6 2.2-1.5"/>',
  funnel:
    '<path d="M3 4h18l-6.8 8v6.5l-4.4 2V12L3 4z" fill="currentColor" fill-opacity="0.12" stroke="none"/><path d="M3 4h18l-6.8 8v6.5l-4.4 2V12L3 4z"/>',
  ctr:
    '<circle cx="11" cy="11" r="7" fill="currentColor" fill-opacity="0.09" stroke="none"/><circle cx="11" cy="11" r="7"/><circle cx="11" cy="11" r="3"/><path d="M13 13l7 3.5-3 1.2-1.2 3L13 13z" fill="currentColor" fill-opacity="0.25"/>',
  cpm:
    '<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z" fill="currentColor" fill-opacity="0.1" stroke="none"/><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.8"/>',
  cpc:
    '<path d="M5 4l13 6-5.2 2-2 5.2L5 4z" fill="currentColor" fill-opacity="0.15"/><path d="M5 4l13 6-5.2 2-2 5.2L5 4z"/><circle cx="17.5" cy="17.5" r="3.5"/>',
  compound:
    '<path d="M4 18c4-.5 7.5-2.5 10.5-6.5C16.2 9.2 17.5 6.8 19 4v14H4z" fill="currentColor" fill-opacity="0.14" stroke="none"/><path d="M4 18c4.5-.5 8-2.8 11-7 1.4-2 2.7-4.5 4-7"/><path d="M15.5 4H19v3.5"/><path d="M4 19h16"/>',
  'simple-int':
    '<path d="M4 18h16" stroke-opacity="0.35"/><path d="M5 16L19 7"/><circle cx="19" cy="7" r="1.8" fill="currentColor" fill-opacity="0.25"/><path d="M6.5 9.5h3.5M8.25 7.75v3.5"/>',
  loan:
    '<rect x="3" y="5" width="18" height="15" rx="2.5" fill="currentColor" fill-opacity="0.1" stroke="none"/><rect x="3" y="5" width="18" height="15" rx="2.5"/><path d="M3 10h18"/><path d="M7.5 3v4"/><path d="M16.5 3v4"/><path d="M7.5 14.5h9"/>',
  mortgage:
    '<path d="M3 10.5L12 3.5l9 7V20a1 1 0 01-1 1H4a1 1 0 01-1-1v-9.5z" fill="currentColor" fill-opacity="0.11" stroke="none"/><path d="M3 10.5L12 3.5l9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-5.5h5V20"/>',
  sip:
    '<circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.1" stroke="none"/><path d="M12 4a8 8 0 017.5 5.2"/><path d="M19.5 4.8v4.4h-4.4"/><path d="M12 20a8 8 0 01-7.5-5.2"/><path d="M4.5 19.2v-4.4h4.4"/><circle cx="12" cy="12" r="2.2"/>',
  cagr:
    '<rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" fill-opacity="0.09" stroke="none"/><path d="M4 17l5-5 4 3 7-8"/><path d="M16 7h4v4"/><path d="M4 19h16"/>',
  inflation:
    '<circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.1" stroke="none"/><circle cx="12" cy="12" r="8.5"/><path d="M12 8.5v7"/><path d="M9 12.5l3 3 3-3"/><path d="M8 7h8" stroke-opacity="0.4"/>',
  rule72:
    '<rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" fill-opacity="0.11" stroke="none"/><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M6.5 9.5h4l-2.8 6"/><path d="M13.5 10.5a1.8 1.8 0 013.6 0c0 1.6-3.6 3.2-3.6 5h3.8"/>',
  discount:
    '<path d="M3.5 12V4.5a1 1 0 011-1H12l8.5 8.5a1.4 1.4 0 010 2l-6.5 6.5a1.4 1.4 0 01-2 0L3.5 12z" fill="currentColor" fill-opacity="0.12" stroke="none"/><path d="M3.5 12V4.5a1 1 0 011-1H12l8.5 8.5a1.4 1.4 0 010 2l-6.5 6.5a1.4 1.4 0 01-2 0L3.5 12z"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/>',
  'unit-price':
    '<path d="M12 4v16"/><path d="M7 20h10"/><path d="M5 7h14"/><path d="M5 7l-2.5 5.5a3 3 0 005 0L5 7z" fill="currentColor" fill-opacity="0.12"/><path d="M19 7l-2.5 5.5a3 3 0 005 0L19 7z" fill="currentColor" fill-opacity="0.12"/>',
  tip:
    '<circle cx="8.5" cy="9" r="3" fill="currentColor" fill-opacity="0.13"/><circle cx="8.5" cy="9" r="3"/><circle cx="15.5" cy="9" r="3"/><path d="M3.5 19c0-2.5 2.2-4.2 5-4.2s5 1.7 5 4.2"/><path d="M14 14.9c2.6.2 4.5 1.8 4.5 4.1"/>',
  calendar:
    '<rect x="3" y="4.5" width="18" height="16" rx="2.5" fill="currentColor" fill-opacity="0.1" stroke="none"/><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18"/><path d="M8 2.5v4"/><path d="M16 2.5v4"/><path d="M8 14h2.5v2.5H8z" fill="currentColor"/><path d="M13 14h3"/><path d="M8 18h5"/>',
  zakat:
    '<path d="M12 3v3"/><path d="M5 10l7-3 7 3"/><path d="M5 10l-2 5h4l-2-5z" fill="currentColor" fill-opacity="0.15"/><path d="M19 10l-2 5h4l-2-5z" fill="currentColor" fill-opacity="0.15"/><path d="M12 7v13"/><path d="M8 20h8"/>',
  'pdf-excel':
    '<rect x="3.5" y="3.5" width="17" height="17" rx="2" fill="currentColor" fill-opacity="0.1" stroke="none"/><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9h17"/><path d="M9.5 3.5v17"/><path d="M14 13l3 4M17 13l-3 4"/>',
  'data-sync':
    '<rect x="3" y="5" width="7.5" height="14" rx="1.5" fill="currentColor" fill-opacity="0.11"/><rect x="13.5" y="5" width="7.5" height="14" rx="1.5"/><path d="M10.5 9.5h3"/><path d="M12.2 8l1.6 1.5-1.6 1.5"/><path d="M13.5 14.5h-3"/><path d="M11.8 13l-1.6 1.5 1.6 1.5"/>',
  'report-pdf':
    '<path d="M6 3h8l4 4v13a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z" fill="currentColor" fill-opacity="0.1" stroke="none"/><path d="M6 3h8l4 4v13a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z"/><path d="M14 3v4h4"/><path d="M8.5 15.5h7"/><path d="M8.5 12.5h4.5"/><path d="M8.5 9.5h2"/>',
  'income-tax':
    '<rect x="4" y="14" width="4" height="6" rx="0.8" fill="currentColor" fill-opacity="0.14"/><rect x="10" y="10" width="4" height="10" rx="0.8" fill="currentColor" fill-opacity="0.18"/><rect x="16" y="6" width="4" height="14" rx="0.8"/><path d="M4 10l6-4 5 2 5-4"/>',
  payroll:
    '<rect x="3" y="5" width="18" height="14" rx="2" fill="currentColor" fill-opacity="0.1" stroke="none"/><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11.5" r="2.2"/><path d="M5.8 16.5a3.2 3.2 0 016.4 0"/><path d="M14.5 10h3.5"/><path d="M14.5 13.5h3.5"/>',
  corporate:
    '<path d="M4 21V5a1 1 0 011-1h8a1 1 0 011 1v16H4z" fill="currentColor" fill-opacity="0.11" stroke="none"/><path d="M4 21V5a1 1 0 011-1h8a1 1 0 011 1v16"/><path d="M14 10h5a1 1 0 011 1v10"/><path d="M2 21h20"/><path d="M8 8h2M8 12h2M8 16h2M17 14h.5M17 17.5h.5"/>',
  'cap-gains':
    '<path d="M4 17l5-5.5 4 3 7-7.5v10H4z" fill="currentColor" fill-opacity="0.13" stroke="none"/><path d="M4 17l5-5.5 4 3 7-7.5"/><path d="M16 7h4v4"/><path d="M4 20h16"/>',
  'gst-vat':
    '<rect x="4" y="3.5" width="16" height="17" rx="2.5" fill="currentColor" fill-opacity="0.11" stroke="none"/><rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M15.5 8.5l-7 7"/><circle cx="9.2" cy="9.2" r="1.2" fill="currentColor"/><circle cx="14.8" cy="14.8" r="1.2" fill="currentColor"/>',
  property:
    '<path d="M3 11l9-7.5L21 11v9a1 1 0 01-1 1H4a1 1 0 01-1-1v-9z" fill="currentColor" fill-opacity="0.11" stroke="none"/><path d="M3 11l9-7.5L21 11"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 14.5h5v5.5h-5z"/>',
  estate:
    '<path d="M12 3l8 3.5V12c0 4.8-3.4 8.2-8 9.5-4.6-1.3-8-4.7-8-9.5V6.5L12 3z" fill="currentColor" fill-opacity="0.12" stroke="none"/><path d="M12 3l8 3.5V12c0 4.8-3.4 8.2-8 9.5-4.6-1.3-8-4.7-8-9.5V6.5L12 3z"/><path d="M9.5 12l2 2 3.5-4"/>',
  credits:
    '<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.1" stroke="none"/><circle cx="12" cy="12" r="9"/><path d="M8.8 12.2l2.1 2.1 4.4-4.5"/>',
  refund:
    '<path d="M4 12a8 8 0 0114-5.2L20 9" /><path d="M20 4.5V9h-4.5"/><path d="M20 12a8 8 0 01-14 5.2L4 15"/><path d="M4 19.5V15h4.5"/><path d="M12 9.5v5"/><path d="M10.2 11.2c0-.8.8-1.3 1.8-1.3s1.8.4 1.8 1.2-3.6 1-3.6 2.3c0 .8.8 1.3 1.8 1.3s1.8-.5 1.8-1.3"/>',
  vehicle:
    '<path d="M5 11l2-4.5h10l2 4.5v5.5a1 1 0 01-1 1h-1v1.5h-2V17.5H9v1.5H7V17.5H6a1 1 0 01-1-1V11z" fill="currentColor" fill-opacity="0.11"/><circle cx="8" cy="14" r="1.2" fill="currentColor"/><circle cx="16" cy="14" r="1.2" fill="currentColor"/><path d="M6.2 11h11.6"/>',
  retirement:
    '<circle cx="12" cy="13" r="7.5" fill="currentColor" fill-opacity="0.1" stroke="none"/><path d="M5 17.5a7 7 0 0114 0"/><path d="M3 19.5h18"/><path d="M12 6.5V3.5"/><path d="M7.5 8.5L5.5 6.5"/><path d="M16.5 8.5l2-2"/>',
  knowledge:
    '<path d="M4 5.5A2.5 2.5 0 016.5 3H12v16.5H6.5A2.5 2.5 0 004 22V5.5z" fill="currentColor" fill-opacity="0.11"/><path d="M20 5.5A2.5 2.5 0 0017.5 3H12v16.5h5.5A2.5 2.5 0 0120 22V5.5z"/>',
  globe:
    '<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.09" stroke="none"/><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.2" ry="9"/><path d="M3.5 12h17"/>',
  'invoice-extract':
    '<path d="M5 4h9l4 4v12a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z" fill="currentColor" fill-opacity="0.1" stroke="none"/><path d="M5 4h9l4 4v12a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z"/><path d="M14 4v4h4"/><path d="M7.5 12h9" stroke-dasharray="2 2"/><path d="M8 15.5h5"/><path d="M8 8.5h3"/>',
  'credit-card':
    '<rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="currentColor" fill-opacity="0.11" stroke="none"/><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19"/><path d="M6 14.5h4.5"/><path d="M15 14.5l1.3 1.3 2.5-2.6"/>',
  'fx-currency':
    '<circle cx="8" cy="12" r="5" fill="currentColor" fill-opacity="0.12"/><circle cx="16" cy="12" r="5" fill="currentColor" fill-opacity="0.08"/><path d="M9.5 4.5l3 2.5-3 2.5"/><path d="M14.5 19.5l-3-2.5 3-2.5"/><path d="M7.5 10.5v3"/><path d="M16.5 10.5v3"/>',
  'paypal-fee':
    '<rect x="4" y="4" width="16" height="16" rx="2.5" fill="currentColor" fill-opacity="0.1" stroke="none"/><rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M9 17V7h3.5a2.5 2.5 0 010 5H9"/><path d="M15.5 15.5h3.5"/><path d="M17.2 13.8v3.4"/>',
  amortization:
    '<rect x="4" y="13" width="3.5" height="7" rx="0.8" fill="currentColor" fill-opacity="0.14"/><rect x="10.2" y="10" width="3.5" height="10" rx="0.8" fill="currentColor" fill-opacity="0.16"/><rect x="16.5" y="6" width="3.5" height="14" rx="0.8"/><path d="M4 6l16 6"/><path d="M17 13l3-1-1-3"/>',
  savings:
    '<ellipse cx="12" cy="13.5" rx="7.5" ry="5.5" fill="currentColor" fill-opacity="0.12"/><ellipse cx="12" cy="13.5" rx="7.5" ry="5.5"/><path d="M9.5 5.5a2.5 2.5 0 015 0"/><path d="M10 10h4"/><circle cx="15.5" cy="12" r="0.8" fill="currentColor"/><path d="M8.5 18.5v2M15.5 18.5v2"/>',
  payment:
    '<rect x="3.5" y="4" width="17" height="16" rx="2.5" fill="currentColor" fill-opacity="0.1" stroke="none"/><rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M7.5 9h9"/><path d="M7.5 13h5"/><path d="M15 14l2 2 3-3"/>',
};

const SLUG_SYMBOL_MAP: Record<string, SymbolKey> = {
  'invoice-generator': 'invoice',
  'receipt-generator': 'receipt',
  'quote-generator': 'quote',
  'bill-generator': 'bill',
  'expense-report': 'expense',
  'invoice-hours': 'timesheet',
  'purchase-order': 'po',
  'proforma-invoice': 'proforma',
  'credit-note': 'credit-note',
  'packing-slip': 'packing-slip',
  'amount-in-words': 'cheque',
  'profit-margin': 'margin',
  'markup-calculator': 'markup',
  'break-even-calculator': 'break-even',
  'revenue-calculator': 'revenue',
  'commission-calculator': 'commission',
  'freelance-rate-calculator': 'freelance',
  'salary-calculator': 'salary',
  'roi-calculator': 'roi',
  'conversion-rate': 'funnel',
  'ctr-calculator': 'ctr',
  'cpm-calculator': 'cpm',
  'cpc-calculator': 'cpc',
  'compound-interest': 'compound',
  'simple-interest': 'simple-int',
  'loan-calculator': 'loan',
  'emi-calculator': 'loan',
  'mortgage-calculator': 'mortgage',
  'sip-calculator': 'sip',
  'cagr-calculator': 'cagr',
  'inflation-calculator': 'inflation',
  'rule-of-72': 'rule72',
  'discount-calculator': 'discount',
  'unit-price': 'unit-price',
  'tip-calculator': 'tip',
  'working-days': 'calendar',
  'zakat-calculator': 'zakat',
  'pdf-bank-statement-to-excel': 'pdf-excel',
  'csv-to-qbo': 'data-sync',
  'qbo-to-csv': 'data-sync',
  'ofx-to-pdf': 'report-pdf',
  'ofx-to-qfx': 'data-sync',
  'qfx-to-csv': 'pdf-excel',
  'qfx-to-excel': 'pdf-excel',
  'qfx-to-pdf': 'report-pdf',
  'qfx-to-ofx': 'data-sync',
  'iif-to-csv': 'data-sync',
  'iif-to-excel': 'pdf-excel',
  'qif-to-csv': 'data-sync',
  'qif-to-excel': 'pdf-excel',
  'qif-to-pdf': 'report-pdf',
  'dave-ramsey-retirement-calculator': 'retirement',
  'invoice-extractor': 'invoice-extract',
  'credit-card-validator': 'credit-card',
  'currency-calculator': 'fx-currency',
  'payment-due-date-calculator': 'calendar',
  'split-bill-calculator': 'tip',
  'paypal-fee-calculator': 'paypal-fee',
  '401k-calculator': 'retirement',
  'sales-tax-calculator': 'gst-vat',
  'amortization-calculator': 'amortization',
  'retirement-calculator': 'retirement',
  'payment-calculator': 'payment',
  'investment-calculator': 'cagr',
  'savings-calculator': 'savings',
  'auto-loan-calculator': 'vehicle',
};

export type SymbolTone =
  | 'docs'
  | 'biz'
  | 'loans'
  | 'accounting'
  | 'income'
  | 'payroll'
  | 'gst'
  | 'property'
  | 'corporate'
  | 'retirement'
  | 'knowledge'
  | 'globe';

export const TONE_BADGE_CLASSES: Record<SymbolTone, string> = {
  docs: 'bg-indigo-500/12 text-indigo-700 border-indigo-500/25 dark:bg-indigo-400/15 dark:text-indigo-300 dark:border-indigo-400/25',
  biz: 'bg-amber-500/15 text-amber-800 border-amber-500/30 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/25',
  loans: 'bg-emerald-500/12 text-emerald-700 border-emerald-500/25 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/25',
  accounting: 'bg-sky-500/12 text-sky-700 border-sky-500/25 dark:bg-sky-400/15 dark:text-sky-300 dark:border-sky-400/25',
  income: 'bg-blue-500/12 text-blue-700 border-blue-500/25 dark:bg-blue-400/15 dark:text-blue-300 dark:border-blue-400/25',
  payroll: 'bg-teal-500/12 text-teal-700 border-teal-500/25 dark:bg-teal-400/15 dark:text-teal-300 dark:border-teal-400/25',
  gst: 'bg-rose-500/12 text-rose-700 border-rose-500/25 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/25',
  property: 'bg-orange-500/12 text-orange-700 border-orange-500/25 dark:bg-orange-400/15 dark:text-orange-300 dark:border-orange-400/25',
  corporate: 'bg-violet-500/12 text-violet-700 border-violet-500/25 dark:bg-violet-400/15 dark:text-violet-300 dark:border-violet-400/25',
  retirement: 'bg-yellow-500/15 text-yellow-800 border-yellow-500/30 dark:bg-yellow-400/15 dark:text-yellow-300 dark:border-yellow-400/25',
  knowledge: 'bg-cyan-500/12 text-cyan-700 border-cyan-500/25 dark:bg-cyan-400/15 dark:text-cyan-300 dark:border-cyan-400/25',
  globe: 'bg-blue-500/12 text-blue-700 border-blue-500/25 dark:bg-blue-400/15 dark:text-blue-300 dark:border-blue-400/25',
};

export const TONE_PILL_CLASSES: Record<SymbolTone, string> = {
  docs: 'bg-indigo-500/12 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300',
  biz: 'bg-amber-500/15 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300',
  loans: 'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300',
  accounting: 'bg-sky-500/12 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300',
  income: 'bg-blue-500/12 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300',
  payroll: 'bg-teal-500/12 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300',
  gst: 'bg-rose-500/12 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300',
  property: 'bg-orange-500/12 text-orange-700 dark:bg-orange-400/15 dark:text-orange-300',
  corporate: 'bg-violet-500/12 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300',
  retirement: 'bg-yellow-500/15 text-yellow-800 dark:bg-yellow-400/15 dark:text-yellow-300',
  knowledge: 'bg-cyan-500/12 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300',
  globe: 'bg-blue-500/12 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300',
};

const SYMBOL_TONE_MAP: Record<SymbolKey, SymbolTone> = {
  invoice: 'docs', receipt: 'docs', quote: 'docs', bill: 'docs', expense: 'docs',
  timesheet: 'docs', po: 'docs', proforma: 'docs', 'credit-note': 'docs', 'packing-slip': 'docs',
  cheque: 'docs', 'invoice-extract': 'docs',
  margin: 'biz', markup: 'biz', 'break-even': 'biz', revenue: 'biz', commission: 'biz',
  freelance: 'biz', salary: 'biz', roi: 'biz', funnel: 'biz', ctr: 'biz', cpm: 'biz', cpc: 'biz',
  'paypal-fee': 'biz',
  compound: 'loans', 'simple-int': 'loans', loan: 'loans', mortgage: 'loans', sip: 'loans',
  cagr: 'loans', inflation: 'loans', rule72: 'loans', discount: 'loans', 'unit-price': 'loans',
  tip: 'loans', calendar: 'loans', zakat: 'loans', amortization: 'loans', savings: 'loans',
  payment: 'loans',
  'pdf-excel': 'accounting', 'data-sync': 'accounting', 'report-pdf': 'accounting',
  'credit-card': 'accounting', 'fx-currency': 'accounting',
  'income-tax': 'income', credits: 'income', refund: 'income',
  payroll: 'payroll',
  'gst-vat': 'gst',
  property: 'property', vehicle: 'property',
  corporate: 'corporate', 'cap-gains': 'corporate', estate: 'corporate',
  retirement: 'retirement',
  knowledge: 'knowledge',
  globe: 'globe',
};

export function resolveSymbolTone(key: SymbolKey): SymbolTone {
  return SYMBOL_TONE_MAP[key] || 'income';
}

export function resolveToolSymbol(slug = '', category = ''): SymbolKey {
  const s = slug.toLowerCase();
  if (SLUG_SYMBOL_MAP[s]) return SLUG_SYMBOL_MAP[s];

  const c = `${s} ${category}`.toLowerCase();
  if (/stamp-duty|property|rental|rpgt/.test(c)) return 'property';
  if (/vehicle|ev-tax|car-tax/.test(c)) return 'vehicle';
  if (/estate|inheritance/.test(c)) return 'estate';
  if (/capital-gains|ltcg/.test(c)) return 'cap-gains';
  if (/corporate|profits-tax|business-income|small-business/.test(c)) return 'corporate';
  if (/payroll|fica|national-insurance|withholding|salary|salaries|net-salary|paye/.test(c)) return 'payroll';
  if (/gst|vat|sst|sales-tax/.test(c)) return 'gst-vat';
  if (/refund|irs/.test(c)) return 'refund';
  if (/credit|eitc|deduction|relief/.test(c)) return 'credits';
  if (/retire|srs|mpf/.test(c)) return 'retirement';
  if (/knowledge|glossary|guide/.test(c)) return 'knowledge';
  if (/country|countries|jurisdiction|globe/.test(c)) return 'globe';
  if (/zakat/.test(c)) return 'zakat';
  if (/income-tax|tax-brackets|tax-slabs|filing|how-to-file|self-employment/.test(c)) return 'income-tax';
  return 'income-tax';
}
