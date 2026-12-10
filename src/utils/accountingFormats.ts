export interface BankTransaction {
  date: string; // YYYY-MM-DD when parseable, else raw string
  description: string;
  amount: number; // positive = credit/deposit, negative = debit/withdrawal
  type: 'DEBIT' | 'CREDIT';
  fitid: string;
  memo?: string;
  checkNum?: string;
  balance?: number;
}

export interface ParsedStatement {
  accountName: string;
  accountType: string;
  currency: string;
  bankId: string;
  accountId: string;
  transactions: BankTransaction[];
}

export function normalizeDate(raw: string): string {
  const s = (raw || '').trim();
  if (!s) return '';
  // OFX YYYYMMDD[HHMMSS...]
  const ofxM = s.match(/^(\d{4})(\d{2})(\d{2})/);
  if (ofxM) return `${ofxM[1]}-${ofxM[2]}-${ofxM[3]}`;
  // ISO YYYY-MM-DD or YYYY/MM/DD
  const isoM = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (isoM) return `${isoM[1]}-${isoM[2].padStart(2, '0')}-${isoM[3].padStart(2, '0')}`;
  // US/QIF MM/DD/YYYY or MM/DD'YY or MM-DD-YYYY
  const qifM = s.match(/^(\d{1,2})[/\-](\d{1,2})['/\-](\d{2,4})$/);
  if (qifM) {
    let yr = qifM[3];
    if (yr.length === 2) yr = Number(yr) >= 70 ? `19${yr}` : `20${yr}`;
    return `${yr}-${qifM[1].padStart(2, '0')}-${qifM[2].padStart(2, '0')}`;
  }
  const d = new Date(s);
  if (!Number.isNaN(d.getTime())) {
    return d.toISOString().slice(0, 10);
  }
  return s;
}

function getTag(block: string, tag: string): string {
  const xmlRe = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const xm = block.match(xmlRe);
  if (xm) return xm[1].trim();
  const sgmlRe = new RegExp(`<${tag}>([^<\\r\\n]*)`, 'i');
  const sm = block.match(sgmlRe);
  return sm ? sm[1].trim() : '';
}

export function parseOfxFamily(text: string): ParsedStatement {
  const currency = getTag(text, 'CURDEF') || 'USD';
  const bankId = getTag(text, 'BANKID') || '000000000';
  const accountId = getTag(text, 'ACCTID') || 'CHECKING-001';
  const acctType = getTag(text, 'ACCTTYPE') || 'CHECKING';
  const org = getTag(text, 'ORG') || 'Bank Export';

  const blocks = [...text.matchAll(/<STMTTRN>([\s\S]*?)(?:<\/STMTTRN>|(?=<STMTTRN>|<\/BANKTRANLIST>))/gi)];
  const transactions: BankTransaction[] = blocks.map((m, idx) => {
    const b = m[1];
    const dt = normalizeDate(getTag(b, 'DTPOSTED'));
    const rawAmt = parseFloat((getTag(b, 'TRNAMT') || '0').replace(/,/g, '')) || 0;
    const rawType = (getTag(b, 'TRNTYPE') || '').toUpperCase();
    const name = getTag(b, 'NAME') || getTag(b, 'MEMO') || `Transaction ${idx + 1}`;
    const memo = getTag(b, 'MEMO');
    const fitid = getTag(b, 'FITID') || `FIT-${dt.replace(/-/g, '')}-${idx + 1}`;
    const checkNum = getTag(b, 'CHECKNUM') || undefined;
    const isCredit = rawAmt > 0 || (rawAmt === 0 && rawType === 'CREDIT');
    return {
      date: dt,
      description: name,
      amount: rawAmt,
      type: isCredit ? 'CREDIT' : 'DEBIT',
      fitid,
      memo: memo && memo !== name ? memo : undefined,
      checkNum,
    };
  });

  return {
    accountName: org,
    accountType: acctType,
    currency,
    bankId,
    accountId,
    transactions,
  };
}

export function parseQif(text: string): ParsedStatement {
  const lines = text.split(/\r?\n/);
  let accountType = 'BANK';
  const transactions: BankTransaction[] = [];
  let cur: Partial<BankTransaction> = {};
  let idx = 0;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('!Type:')) {
      accountType = line.slice(6).trim().toUpperCase() || 'BANK';
      continue;
    }
    if (line === '^') {
      if (cur.date || cur.amount !== undefined || cur.description) {
        idx++;
        const amt = cur.amount ?? 0;
        transactions.push({
          date: cur.date || '',
          description: cur.description || cur.memo || `Entry ${idx}`,
          amount: amt,
          type: amt >= 0 ? 'CREDIT' : 'DEBIT',
          fitid: `QIF-${(cur.date || '0').replace(/-/g, '')}-${idx}`,
          memo: cur.memo,
          checkNum: cur.checkNum,
        });
      }
      cur = {};
      continue;
    }
    const code = line[0];
    const val = line.slice(1).trim();
    if (code === 'D') cur.date = normalizeDate(val);
    else if (code === 'T' || code === 'U') cur.amount = parseFloat(val.replace(/[,$]/g, '')) || 0;
    else if (code === 'P') cur.description = val;
    else if (code === 'M') cur.memo = val;
    else if (code === 'N') cur.checkNum = val;
  }
  if (cur.date || cur.amount !== undefined || cur.description) {
    idx++;
    const amt = cur.amount ?? 0;
    transactions.push({
      date: cur.date || '',
      description: cur.description || cur.memo || `Entry ${idx}`,
      amount: amt,
      type: amt >= 0 ? 'CREDIT' : 'DEBIT',
      fitid: `QIF-${idx}`,
      memo: cur.memo,
      checkNum: cur.checkNum,
    });
  }

  return {
    accountName: 'Quicken QIF Import',
    accountType,
    currency: 'USD',
    bankId: '000000000',
    accountId: 'QIF-ACCOUNT',
    transactions,
  };
}

export function parseIif(text: string): ParsedStatement {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  let trnsHeaders: string[] = [];
  let splHeaders: string[] = [];
  const transactions: BankTransaction[] = [];
  let idx = 0;

  for (const line of lines) {
    const cols = line.split('\t');
    const rec = (cols[0] || '').trim();
    if (rec === '!TRNS') {
      trnsHeaders = cols.map((c) => c.trim().toUpperCase());
      continue;
    }
    if (rec === '!SPL') {
      splHeaders = cols.map((c) => c.trim().toUpperCase());
      continue;
    }
    if (rec === 'TRNS' && trnsHeaders.length > 0) {
      idx++;
      const row: Record<string, string> = {};
      trnsHeaders.forEach((h, i) => (row[h] = (cols[i] || '').trim()));
      const amt = parseFloat((row['AMOUNT'] || '0').replace(/,/g, '')) || 0;
      const dt = normalizeDate(row['DATE'] || '');
      const desc = row['NAME'] || row['MEMO'] || row['ACCNT'] || `Transaction ${idx}`;
      transactions.push({
        date: dt,
        description: desc,
        amount: amt,
        type: amt >= 0 ? 'CREDIT' : 'DEBIT',
        fitid: row['DOCNUM'] || `IIF-${idx}`,
        memo: row['MEMO'] || row['ACCNT'] || undefined,
      });
    } else if (rec === 'SPL' && transactions.length > 0 && splHeaders.length > 0) {
      const row: Record<string, string> = {};
      splHeaders.forEach((h, i) => (row[h] = (cols[i] || '').trim()));
      const last = transactions[transactions.length - 1];
      if (!last.memo && row['ACCNT']) last.memo = row['ACCNT'];
    }
  }

  return {
    accountName: 'QuickBooks IIF Export',
    accountType: 'CHECKING',
    currency: 'USD',
    bankId: '000000000',
    accountId: 'IIF-LEDGER',
    transactions,
  };
}

export function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let cur: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ',') {
        cur.push(field.trim());
        field = '';
      } else if (ch === '\r') {
        continue;
      } else if (ch === '\n') {
        cur.push(field.trim());
        if (cur.some((v) => v !== '')) rows.push(cur);
        cur = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  if (field !== '' || cur.length > 0) {
    cur.push(field.trim());
    if (cur.some((v) => v !== '')) rows.push(cur);
  }
  return rows;
}

export function parseCsvToStatement(
  text: string,
  colMap?: { dateIdx?: number; descIdx?: number; amountIdx?: number; debitIdx?: number; creditIdx?: number }
): ParsedStatement {
  const rows = parseCsvRows(text);
  if (rows.length === 0) {
    return { accountName: 'CSV Import', accountType: 'CHECKING', currency: 'USD', bankId: '000000000', accountId: 'CSV-001', transactions: [] };
  }
  const firstLower = rows[0].map((c) => c.toLowerCase());
  const hasHeader = firstLower.some((c) => /date|desc|memo|payee|amount|debit|credit|balance/.test(c));
  const dataRows = hasHeader ? rows.slice(1) : rows;

  const findCol = (re: RegExp, fallback: number) => {
    if (!hasHeader) return fallback;
    const i = firstLower.findIndex((h) => re.test(h));
    return i >= 0 ? i : -1;
  };

  const dIdx = colMap?.dateIdx ?? (findCol(/date|posted/, 0) >= 0 ? findCol(/date|posted/, 0) : 0);
  const descIdx = colMap?.descIdx ?? (findCol(/desc|payee|merchant|name|narration|particular/, 1) >= 0 ? findCol(/desc|payee|merchant|name|narration|particular/, 1) : 1);
  const amtIdx = colMap?.amountIdx ?? findCol(/^amount$|amt|value/, hasHeader ? -1 : 2);
  const debitIdx = colMap?.debitIdx ?? findCol(/debit|withdraw|outflow/, -1);
  const creditIdx = colMap?.creditIdx ?? findCol(/credit|deposit|inflow/, -1);
  const balIdx = findCol(/balance/, -1);

  const transactions: BankTransaction[] = [];
  dataRows.forEach((r, idx) => {
    const rawDate = r[dIdx] || '';
    const desc = r[descIdx] || `Row ${idx + 1}`;
    let amt = 0;
    if (amtIdx >= 0 && r[amtIdx]) {
      amt = parseFloat(r[amtIdx].replace(/[,$\s₹£€]/g, '').replace(/\(([^)]+)\)/, '-$1')) || 0;
    } else {
      const deb = debitIdx >= 0 ? Math.abs(parseFloat((r[debitIdx] || '0').replace(/[,$\s₹£€]/g, '')) || 0) : 0;
      const cred = creditIdx >= 0 ? Math.abs(parseFloat((r[creditIdx] || '0').replace(/[,$\s₹£€]/g, '')) || 0) : 0;
      amt = cred > 0 ? cred : -deb;
    }
    const bal = balIdx >= 0 && r[balIdx] ? parseFloat(r[balIdx].replace(/[,$\s₹£€]/g, '')) : undefined;
    const dt = normalizeDate(rawDate);
    transactions.push({
      date: dt,
      description: desc,
      amount: amt,
      type: amt >= 0 ? 'CREDIT' : 'DEBIT',
      fitid: `CSV-${(dt || '0').replace(/-/g, '')}-${idx + 1}`,
      balance: Number.isFinite(bal) ? bal : undefined,
    });
  });

  return {
    accountName: 'Bank CSV Import',
    accountType: 'CHECKING',
    currency: 'USD',
    bankId: '000000000',
    accountId: 'CSV-ACCOUNT',
    transactions,
  };
}

export function parseBankStatementText(text: string): ParsedStatement {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const transactions: BankTransaction[] = [];
  const dateRe = /^(\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{2,4}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{2,4})/i;
  const numRe = /([+-]?\(?[$₹£€]?\d{1,3}(?:,\d{3})*(?:\.\d{2})\)?|[+-]?\d+\.\d{2})/g;

  lines.forEach((line, idx) => {
    const dm = line.match(dateRe);
    if (!dm) return;
    const dt = normalizeDate(dm[1]);
    const rest = line.slice(dm[0].length).trim();
    const nums = [...rest.matchAll(numRe)];
    if (nums.length === 0) return;

    const firstNumPos = nums[0].index ?? rest.length;
    const desc = rest.slice(0, firstNumPos).replace(/\s{2,}/g, ' ').trim() || `Statement Line ${idx + 1}`;
    const cleanNum = (s: string) => {
      const neg = s.includes('(') || s.startsWith('-');
      const v = parseFloat(s.replace(/[^0-9.]/g, '')) || 0;
      return neg ? -v : v;
    };
    let amt = cleanNum(nums[0][0]);
    let bal: number | undefined;
    if (nums.length >= 2) {
      bal = Math.abs(cleanNum(nums[nums.length - 1][0]));
      amt = cleanNum(nums[0][0]);
      if (amt > 0 && /\b(debit|withdrawal|payment|purchase|pos|atm|fee|charge|dr)\b/i.test(desc)) {
        amt = -amt;
      }
    }
    transactions.push({
      date: dt,
      description: desc,
      amount: amt,
      type: amt >= 0 ? 'CREDIT' : 'DEBIT',
      fitid: `STMT-${idx + 1}`,
      balance: bal,
    });
  });

  return {
    accountName: 'Bank Statement Extraction',
    accountType: 'CHECKING',
    currency: 'USD',
    bankId: '000000000',
    accountId: 'STATEMENT-001',
    transactions,
  };
}

export function serializeToCsv(stmt: ParsedStatement): string {
  const esc = (v: string | number | undefined) => {
    const s = String(v ?? '');
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const header = ['Date', 'Description', 'Type', 'Amount', 'Reference ID', 'Memo', 'Balance'].join(',');
  const rows = stmt.transactions.map((tx) =>
    [esc(tx.date), esc(tx.description), esc(tx.type), tx.amount.toFixed(2), esc(tx.fitid), esc(tx.memo || ''), tx.balance !== undefined ? tx.balance.toFixed(2) : ''].join(',')
  );
  return [header, ...rows].join('\r\n');
}

export function serializeToOfxFamily(stmt: ParsedStatement, target: 'OFX' | 'QFX' | 'QBO', intuitBid = '3000'): string {
  const now = new Date();
  const stamp = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(now.getUTCDate()).padStart(2, '0')}120000`;
  const dates = stmt.transactions.map((t) => t.date.replace(/-/g, '')).filter((d) => /^\d{8}$/.test(d)).sort();
  const dtStart = dates[0] || stamp.slice(0, 8);
  const dtEnd = dates[dates.length - 1] || stamp.slice(0, 8);
  const totalBal = stmt.transactions.reduce((s, t) => s + t.amount, 0).toFixed(2);
  const xmlEsc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const trnsXml = stmt.transactions
    .map((tx) => {
      const dt = (tx.date.replace(/-/g, '') || dtStart).padEnd(8, '0').slice(0, 8);
      return [
        '<STMTTRN>',
        `<TRNTYPE>${tx.amount >= 0 ? 'CREDIT' : 'DEBIT'}`,
        `<DTPOSTED>${dt}`,
        `<TRNAMT>${tx.amount.toFixed(2)}`,
        `<FITID>${xmlEsc(tx.fitid)}`,
        `<NAME>${xmlEsc(tx.description.slice(0, 32))}`,
        tx.memo ? `<MEMO>${xmlEsc(tx.memo.slice(0, 64))}` : '',
        tx.checkNum ? `<CHECKNUM>${xmlEsc(tx.checkNum)}` : '',
        '</STMTTRN>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const fiBlock =
    target === 'OFX'
      ? `<FI>\n<ORG>${xmlEsc(stmt.accountName)}\n<FID>1001\n</FI>`
      : `<FI>\n<ORG>${xmlEsc(stmt.accountName)}\n<FID>${intuitBid}\n</FI>\n<INTU.BID>${intuitBid}`;

  const headerLines = [
    'OFXHEADER:100',
    'DATA:OFXSGML',
    'VERSION:102',
    'SECURITY:NONE',
    'ENCODING:UTF-8',
    'CHARSET:NONE',
    'COMPRESSION:NONE',
    'OLDFILEUID:NONE',
    'NEWFILEUID:NONE',
    '',
  ].join('\n');

  return `${headerLines}<OFX>
<SIGNONMSGSRSV1>
<SONRS>
<STATUS>
<CODE>0
<SEVERITY>INFO
</STATUS>
<DTSERVER>${stamp}
<LANGUAGE>ENG
${fiBlock}
</SONRS>
</SIGNONMSGSRSV1>
<BANKMSGSRSV1>
<STMTTRNRS>
<TRNUID>1001
<STATUS>
<CODE>0
<SEVERITY>INFO
</STATUS>
<STMTRS>
<CURDEF>${stmt.currency || 'USD'}
<BANKACCTFROM>
<BANKID>${stmt.bankId || '000000000'}
<ACCTID>${stmt.accountId || '00001'}
<ACCTTYPE>${stmt.accountType || 'CHECKING'}
</BANKACCTFROM>
<BANKTRANLIST>
<DTSTART>${dtStart}
<DTEND>${dtEnd}
${trnsXml}
</BANKTRANLIST>
<LEDGERBAL>
<BALAMT>${totalBal}
<DTASOF>${dtEnd}
</LEDGERBAL>
</STMTRS>
</STMTTRNRS>
</BANKMSGSRSV1>
</OFX>
`;
}

// Pure-JS Stored-ZIP OOXML (.xlsx) workbook generator (zero external dependencies)
const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function colRef(colIdx: number): string {
  let s = '';
  let n = colIdx;
  while (n >= 0) {
    s = String.fromCharCode((n % 26) + 65) + s;
    n = Math.floor(n / 26) - 1;
  }
  return s;
}

export function buildXlsxBytes(sheetName: string, rows: (string | number)[][]): Uint8Array {
  const enc = new TextEncoder();
  const xmlEsc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const sheetRowsXml = rows
    .map((r, rIdx) => {
      const cells = r
        .map((val, cIdx) => {
          const ref = `${colRef(cIdx)}${rIdx + 1}`;
          if (typeof val === 'number' && Number.isFinite(val)) {
            return `<c r="${ref}"><v>${val}</v></c>`;
          }
          return `<c r="${ref}" t="inlineStr"><is><t>${xmlEsc(String(val ?? ''))}</t></is></c>`;
        })
        .join('');
      return `<row r="${rIdx + 1}">${cells}</row>`;
    })
    .join('');

  const files: { name: string; data: Uint8Array }[] = [
    {
      name: '[Content_Types].xml',
      data: enc.encode(
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`
      ),
    },
    {
      name: '_rels/.rels',
      data: enc.encode(
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`
      ),
    },
    {
      name: 'xl/workbook.xml',
      data: enc.encode(
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xmlEsc(sheetName.slice(0, 31))}" sheetId="1" r:id="rId1"/></sheets></workbook>`
      ),
    },
    {
      name: 'xl/_rels/workbook.xml.rels',
      data: enc.encode(
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`
      ),
    },
    {
      name: 'xl/worksheets/sheet1.xml',
      data: enc.encode(
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${sheetRowsXml}</sheetData></worksheet>`
      ),
    },
  ];

  // Assemble Stored ZIP archive
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const f of files) {
    const nameBytes = enc.encode(f.name);
    const crc = crc32(f.data);
    const size = f.data.length;

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8
    lv.setUint16(8, 0, true); // Stored
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);

    localParts.push(lh, f.data);
    centralParts.push(ch);
    offset += lh.length + size;
  }

  const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  const totalLen = offset + centralSize + eocd.length;
  const out = new Uint8Array(totalLen);
  let pos = 0;
  for (const p of localParts) {
    out.set(p, pos);
    pos += p.length;
  }
  for (const p of centralParts) {
    out.set(p, pos);
    pos += p.length;
  }
  out.set(eocd, pos);
  return out;
}

export function statementToXlsxBytes(stmt: ParsedStatement): Uint8Array {
  const rows: (string | number)[][] = [
    ['Date', 'Description', 'Type', 'Amount', 'Reference ID', 'Memo', 'Balance'],
    ...stmt.transactions.map((tx) => [
      tx.date,
      tx.description,
      tx.type,
      Number(tx.amount.toFixed(2)),
      tx.fitid,
      tx.memo || '',
      tx.balance !== undefined ? Number(tx.balance.toFixed(2)) : '',
    ]),
  ];
  return buildXlsxBytes('Transactions', rows);
}
