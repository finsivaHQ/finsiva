export interface ExtractedLineItem {
  description: string;
  qty: number;
  unitPrice: number;
  amount: number;
}

export interface ExtractedInvoiceData {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  vendorName: string;
  vendorEmail: string;
  taxId: string;
  currency: string;
  subtotal: number | null;
  taxAmount: number | null;
  taxRatePct: number | null;
  discountAmount: number | null;
  totalAmount: number | null;
  lineItems: ExtractedLineItem[];
  rawLineCount: number;
}

export const SAMPLE_INVOICE_TEXT = `NORTHSTAR DIGITAL SYSTEMS LLC
EIN: 84-2910482 | billing@northstardigital.example
TAX INVOICE

Invoice Number: INV-2026-0842
Issue Date: 2026-11-15
Due Date: 2026-12-15
Payment Terms: Net 30
Bill To: Apex Retail Holdings Inc.

Description                                     Qty     Unit Price    Amount
Enterprise Cloud Architecture Audit               1      $1,800.00   $1,800.00
API Security & Compliance Remediation (hrs)      12        $145.00   $1,740.00
Dedicated Staging Infrastructure Setup            1        $460.00     $460.00

Subtotal: $4,000.00
Sales Tax (8.25%): $330.00
Total Amount Due: $4,330.00`;

function parseMoneyNumber(raw: string): number {
  const cleaned = raw.replace(/[,$\s€£₹¥]/g, '').replace(/[^\d.-]/g, '');
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}

function detectCurrency(text: string): string {
  if (/₹|INR\b|Rs\.?/i.test(text)) return 'INR';
  if (/€|EUR\b/i.test(text)) return 'EUR';
  if (/£|GBP\b/i.test(text)) return 'GBP';
  if (/S\$|SGD\b/i.test(text)) return 'SGD';
  if (/A\$|AUD\b/i.test(text)) return 'AUD';
  if (/C\$|CAD\b/i.test(text)) return 'CAD';
  if (/PKR\b/i.test(text)) return 'PKR';
  if (/MYR\b|RM\s*\d/i.test(text)) return 'MYR';
  if (/₱|PHP\b/i.test(text)) return 'PHP';
  if (/¥|JPY\b/i.test(text)) return 'JPY';
  return 'USD';
}

function normalizeExtractedDate(raw: string): string {
  const s = (raw || '').trim();
  if (!s) return '';
  if (/^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/.test(s)) {
    const [y, m, d] = s.split(/[-/]/);
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }
  const parsed = new Date(s);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return s;
}

export function extractInvoiceData(rawText: string): ExtractedInvoiceData {
  const text = (rawText || '').replace(/\r/g, '\n');
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const currency = detectCurrency(text);

  // Invoice Number
  const invMatch =
    text.match(/(?:Invoice\s*(?:#|No\.?|Number)|Inv\.?\s*#|Bill\s*(?:#|No\.?)|Reference)\s*[:#-]?\s*([A-Z0-9][A-Z0-9\-_/]{1,30})/i) ||
    text.match(/\b(INV[-_/]\d{2,}[A-Z0-9-]*)\b/i);
  const invoiceNumber = invMatch ? invMatch[1].trim() : '';

  // Issue Date & Due Date
  const datePattern = '(\\d{4}[-/]\\d{1,2}[-/]\\d{1,2}|\\d{1,2}[-/]\\d{1,2}[-/]\\d{2,4}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\s+\\d{1,2},?\\s+\\d{4}|\\d{1,2}\\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\s+\\d{4})';
  const issueMatch = text.match(new RegExp(`(?:Invoice\\s+Date|Issue\\s+Date|Issued|Date)\\s*[:#-]?\\s*${datePattern}`, 'i'));
  const dueMatch = text.match(new RegExp(`(?:Due\\s+Date|Payment\\s+Due|Pay\\s+By)\\s*[:#-]?\\s*${datePattern}`, 'i'));
  const issueDate = issueMatch ? normalizeExtractedDate(issueMatch[1]) : '';
  const dueDate = dueMatch ? normalizeExtractedDate(dueMatch[1]) : '';

  // Email & Tax ID
  const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const vendorEmail = emailMatch ? emailMatch[0] : '';
  const taxIdMatch = text.match(/(?:EIN|VAT(?:\s+No\.?)?|GSTIN|TIN|TRN|Tax\s*ID|ABN|NTN)\s*[:#-]?\s*([A-Z0-9-]{6,24})/i);
  const taxId = taxIdMatch ? taxIdMatch[1].trim() : '';

  // Vendor Name heuristic: first header line not containing generic metadata words
  let vendorName = '';
  for (const line of lines.slice(0, 6)) {
    if (/^(tax\s*invoice|invoice|receipt|bill\s*to|ship\s*to|ein|vat|gst|date|due|page)/i.test(line)) continue;
    if (line.length >= 3 && line.length <= 70) {
      vendorName = line.replace(/\s*\|\s*.*$/, '').trim();
      break;
    }
  }

  // Monetary Totals
  const numRx = '[$€£₹¥]?\\s*([\\d,]+(?:\\.\\d{1,2})?)';
  const subMatch = text.match(new RegExp(`(?:Sub[- ]?total|Net\\s+Amount|Taxable\\s+Amount)[^\\d\\n]{0,20}${numRx}`, 'i'));
  const taxMatch = text.match(new RegExp(`(?:Sales\\s+Tax|VAT|GST|Tax\\s+Amount|CGST|SGST)(?:\\s*\\(\\s*(\\d+(?:\\.\\d+)?)%\\s*\\))?[^\\d\\n]{0,20}${numRx}`, 'i'));
  const discMatch = text.match(new RegExp(`(?:Discount|Rebate|Deduction)[^\\d\\n]{0,20}-?${numRx}`, 'i'));
  const totalMatch =
    text.match(new RegExp(`(?:Total\\s+Amount\\s+Due|Balance\\s+Due|Grand\\s+Total|Amount\\s+Due|Total\\s+Payable|Invoice\\s+Total)[^\\d\\n]{0,20}${numRx}`, 'i')) ||
    text.match(new RegExp(`\\bTotal\\b[^\\d\\n]{0,20}${numRx}`, 'i'));

  let subtotal = subMatch ? parseMoneyNumber(subMatch[1]) : null;
  let taxRatePct = taxMatch && taxMatch[1] ? Number(taxMatch[1]) : null;
  let taxAmount = taxMatch && taxMatch[2] ? parseMoneyNumber(taxMatch[2]) : null;
  const discountAmount = discMatch ? parseMoneyNumber(discMatch[1]) : null;
  let totalAmount = totalMatch ? parseMoneyNumber(totalMatch[1]) : null;

  // Line Items Extraction
  const lineItems: ExtractedLineItem[] = [];
  for (const line of lines) {
    // Skip header/summary lines
    if (/^(subtotal|sub-total|tax|sales tax|vat|gst|discount|total|balance|amount due|grand total|invoice|issue date|due date|payment|bill to|description\s+qty)/i.test(line)) {
      continue;
    }
    // Pattern A: Description  <qty>  <unitPrice>  <amount>
    const m3 = line.match(/^(.+?)\s{2,}(\d+(?:\.\d+)?)\s+[$€£₹¥]?\s*([\d,]+\.\d{2})\s+[$€£₹¥]?\s*([\d,]+\.\d{2})$/);
    if (m3) {
      const qty = Number(m3[2]);
      const unitPrice = parseMoneyNumber(m3[3]);
      const amount = parseMoneyNumber(m3[4]);
      if (Number.isFinite(qty) && Number.isFinite(unitPrice) && Number.isFinite(amount)) {
        lineItems.push({ description: m3[1].trim(), qty, unitPrice, amount });
        continue;
      }
    }
    // Pattern B: Description  <qty> x <unitPrice>  <amount>
    const mCross = line.match(/^(.+?)\s+(\d+(?:\.\d+)?)\s*[x×]\s*[$€£₹¥]?\s*([\d,]+(?:\.\d{1,2})?)\s*=?\s*[$€£₹¥]?\s*([\d,]+\.\d{2})$/i);
    if (mCross) {
      const qty = Number(mCross[2]);
      const unitPrice = parseMoneyNumber(mCross[3]);
      const amount = parseMoneyNumber(mCross[4]);
      if (Number.isFinite(qty) && Number.isFinite(unitPrice) && Number.isFinite(amount)) {
        lineItems.push({ description: mCross[1].trim(), qty, unitPrice, amount });
        continue;
      }
    }
    // Pattern C: Description followed by 2+ spaces and single amount (PDF extraction common)
    const m1 = line.match(/^([A-Za-z][^\d\n]{2,}?)\s{2,}[$€£₹¥]?\s*([\d,]+\.\d{2})$/);
    if (m1) {
      const amount = parseMoneyNumber(m1[2]);
      if (Number.isFinite(amount) && amount > 0) {
        lineItems.push({ description: m1[1].trim(), qty: 1, unitPrice: amount, amount });
      }
    }
  }

  // Fallback reconciliations
  const itemsSum = lineItems.reduce((acc, it) => acc + it.amount, 0);
  if (subtotal === null && itemsSum > 0) subtotal = itemsSum;
  if (totalAmount === null && subtotal !== null) {
    totalAmount = subtotal + (taxAmount || 0) - (discountAmount || 0);
  }
  if (taxRatePct === null && subtotal && subtotal > 0 && taxAmount !== null && taxAmount >= 0) {
    taxRatePct = Number(((taxAmount / subtotal) * 100).toFixed(2));
  }

  return {
    invoiceNumber,
    issueDate,
    dueDate,
    vendorName,
    vendorEmail,
    taxId,
    currency,
    subtotal: subtotal !== null && Number.isFinite(subtotal) ? subtotal : null,
    taxAmount: taxAmount !== null && Number.isFinite(taxAmount) ? taxAmount : null,
    taxRatePct: taxRatePct !== null && Number.isFinite(taxRatePct) ? taxRatePct : null,
    discountAmount: discountAmount !== null && Number.isFinite(discountAmount) ? discountAmount : null,
    totalAmount: totalAmount !== null && Number.isFinite(totalAmount) ? totalAmount : null,
    lineItems,
    rawLineCount: lines.length,
  };
}

export function invoiceToCsv(data: ExtractedInvoiceData): string {
  const esc = (v: string | number | null) => {
    const s = v === null || v === undefined ? '' : String(v);
    return `"${s.replace(/"/g, '""')}"`;
  };
  const header = ['Invoice Number', 'Issue Date', 'Due Date', 'Vendor', 'Currency', 'Item Description', 'Qty', 'Unit Price', 'Line Amount', 'Invoice Subtotal', 'Tax', 'Total'].join(',');
  if (data.lineItems.length === 0) {
    return [
      header,
      [
        esc(data.invoiceNumber),
        esc(data.issueDate),
        esc(data.dueDate),
        esc(data.vendorName),
        esc(data.currency),
        esc('Summary Invoice Total'),
        1,
        esc(data.totalAmount ?? ''),
        esc(data.totalAmount ?? ''),
        esc(data.subtotal ?? ''),
        esc(data.taxAmount ?? ''),
        esc(data.totalAmount ?? ''),
      ].join(','),
    ].join('\n');
  }
  const rows = data.lineItems.map((it) =>
    [
      esc(data.invoiceNumber),
      esc(data.issueDate),
      esc(data.dueDate),
      esc(data.vendorName),
      esc(data.currency),
      esc(it.description),
      it.qty,
      it.unitPrice.toFixed(2),
      it.amount.toFixed(2),
      data.subtotal !== null ? data.subtotal.toFixed(2) : '',
      data.taxAmount !== null ? data.taxAmount.toFixed(2) : '',
      data.totalAmount !== null ? data.totalAmount.toFixed(2) : '',
    ].join(',')
  );
  return [header, ...rows].join('\n');
}
