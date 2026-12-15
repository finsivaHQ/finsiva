export interface CalcMetric {
  id: string;
  label: string;
  value: string;
  rawValue?: number;
  highlight?: boolean;
  hint?: string;
}

export interface CalcResult {
  metrics: CalcMetric[];
  ratio?: {
    title: string;
    primaryLabel: string;
    primaryValue: string;
    primaryPct: number;
    secondaryLabel: string;
    secondaryValue: string;
    secondaryPct: number;
  };
  scheduleHeaders?: string[];
  scheduleRows?: (string | number)[][];
  chartSeries?: {
    title: string;
    baseLabel: string;
    gainLabel: string;
    bars: { label: string; base: number; gain: number }[];
  };
  textOutput?: string;
}

export const CURRENCIES: Record<string, { symbol: string; name: string; subUnit: string; locale: string }> = {
  USD: { symbol: '$', name: 'Dollars', subUnit: 'Cents', locale: 'en-US' },
  EUR: { symbol: '€', name: 'Euros', subUnit: 'Cents', locale: 'en-US' },
  GBP: { symbol: '£', name: 'Pounds', subUnit: 'Pence', locale: 'en-GB' },
  INR: { symbol: '₹', name: 'Rupees', subUnit: 'Paise', locale: 'en-IN' },
  PKR: { symbol: 'Rs ', name: 'Rupees', subUnit: 'Paisa', locale: 'en-PK' },
  SGD: { symbol: 'S$', name: 'Dollars', subUnit: 'Cents', locale: 'en-SG' },
  HKD: { symbol: 'HK$', name: 'Dollars', subUnit: 'Cents', locale: 'en-HK' },
  MYR: { symbol: 'RM', name: 'Ringgit', subUnit: 'Sen', locale: 'en-MY' },
  NZD: { symbol: 'NZ$', name: 'Dollars', subUnit: 'Cents', locale: 'en-NZ' },
  PHP: { symbol: '₱', name: 'Pesos', subUnit: 'Centavos', locale: 'en-PH' },
  IDR: { symbol: 'Rp ', name: 'Rupiah', subUnit: 'Sen', locale: 'id-ID' },
  AED: { symbol: 'AED ', name: 'Dirhams', subUnit: 'Fils', locale: 'en-AE' },
  CAD: { symbol: 'C$', name: 'Dollars', subUnit: 'Cents', locale: 'en-CA' },
  AUD: { symbol: 'A$', name: 'Dollars', subUnit: 'Cents', locale: 'en-AU' },
};

export function fmtMoney(val: number, cur = 'USD', dec = 2): string {
  const c = CURRENCIES[cur] || CURRENCIES.USD;
  const safe = Number.isFinite(val) ? val : 0;
  const sign = safe < 0 ? '-' : '';
  const abs = Math.abs(safe);
  const formatted = abs.toLocaleString(c.locale === 'en-IN' ? 'en-IN' : 'en-US', {
    minimumFractionDigits: cur === 'IDR' ? 0 : dec,
    maximumFractionDigits: cur === 'IDR' ? 0 : dec,
  });
  return `${sign}${c.symbol}${formatted}`;
}

export function fmtNum(val: number, dec = 2): string {
  const safe = Number.isFinite(val) ? val : 0;
  return safe.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

export function fmtPct(val: number, dec = 2): string {
  const safe = Number.isFinite(val) ? val : 0;
  return `${safe.toFixed(dec)}%`;
}

function n(v: unknown, fallback = 0): number {
  const x = typeof v === 'number' ? v : parseFloat(String(v ?? ''));
  return Number.isFinite(x) ? x : fallback;
}

function pos(v: unknown, fallback = 0): number {
  return Math.max(0, n(v, fallback));
}

// English International & Indian Lakh/Crore Number-to-Words Converter
const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function under1000(num: number): string {
  if (num === 0) return '';
  if (num < 20) return ONES[num];
  if (num < 100) return `${TENS[Math.floor(num / 10)]}${num % 10 ? ' ' + ONES[num % 10] : ''}`.trim();
  const rem = num % 100;
  return `${ONES[Math.floor(num / 100)]} Hundred${rem ? ' ' + under1000(rem) : ''}`.trim();
}

function intToWordsIntl(intPart: number): string {
  if (intPart === 0) return 'Zero';
  const scales = ['', 'Thousand', 'Million', 'Billion', 'Trillion'];
  let rem = Math.floor(intPart);
  const parts: string[] = [];
  let idx = 0;
  while (rem > 0 && idx < scales.length) {
    const chunk = rem % 1000;
    if (chunk > 0) {
      parts.unshift(`${under1000(chunk)}${scales[idx] ? ' ' + scales[idx] : ''}`.trim());
    }
    rem = Math.floor(rem / 1000);
    idx++;
  }
  return parts.join(' ').trim();
}

function intToWordsIndian(intPart: number): string {
  if (intPart === 0) return 'Zero';
  let rem = Math.floor(intPart);
  const parts: string[] = [];
  const lastThree = rem % 1000;
  if (lastThree > 0) parts.unshift(under1000(lastThree));
  rem = Math.floor(rem / 1000);
  const units = ['Thousand', 'Lakh', 'Crore', 'Arab', 'Kharab'];
  let uIdx = 0;
  while (rem > 0 && uIdx < units.length) {
    const pair = rem % 100;
    if (pair > 0) parts.unshift(`${under1000(pair)} ${units[uIdx]}`.trim());
    rem = Math.floor(rem / 100);
    uIdx++;
  }
  return parts.join(' ').trim();
}

export function convertAmountToWords(amount: number, currency = 'USD', system: 'intl' | 'indian' = 'intl'): {
  chequeWords: string;
  plainWords: string;
} {
  const safe = Math.max(0, Number.isFinite(amount) ? amount : 0);
  const whole = Math.floor(safe + 1e-9);
  const cents = Math.round((safe - whole) * 100);
  const adjWhole = cents >= 100 ? whole + 1 : whole;
  const adjCents = cents >= 100 ? 0 : cents;

  const cur = CURRENCIES[currency] || CURRENCIES.USD;
  const words = system === 'indian' ? intToWordsIndian(adjWhole) : intToWordsIntl(adjWhole);
  const centWords = adjCents > 0 ? (system === 'indian' ? intToWordsIndian(adjCents) : intToWordsIntl(adjCents)) : '';

  const chequeWords = adjCents > 0
    ? `${words} ${cur.name} and ${centWords} ${cur.subUnit} Only`
    : `${words} ${cur.name} Only`;
  const plainWords = adjCents > 0 ? `${words} Point ${String(adjCents).padStart(2, '0')}` : words;
  return { chequeWords, plainWords };
}

export type TranslateFn = (key: string, vars?: Record<string, string | number>) => string;

const defaultTr: TranslateFn = (key, vars) => {
  if (!vars) return key;
  return key.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
};

export function evaluateFinanceTool(
  slug: string,
  rawInputs: Record<string, unknown>,
  tr: TranslateFn = defaultTr
): CalcResult {
  const cur = String(rawInputs.currency || 'USD');

  switch (slug) {
    case 'compound-interest': {
      const p = pos(rawInputs.principal, 10000);
      const contrib = pos(rawInputs.contribution, 500);
      const rate = pos(rawInputs.rate, 8) / 100;
      const years = Math.min(80, Math.max(1, Math.round(n(rawInputs.years, 10))));
      const compFreq = Math.max(1, Math.round(n(rawInputs.compounding, 12)));
      const contribFreq = Math.max(1, Math.round(n(rawInputs.contribFreq, 12)));

      let bal = p;
      let totalContrib = p;
      const rows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];

      // Step at exact compounding periods when compounding >= contribution frequency (or at common step)
      const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
      const lcm = (a: number, b: number): number => Math.min(365, Math.round((a * b) / gcd(a, b)));
      const stepsPerYear = compFreq === contribFreq ? compFreq : Math.max(12, lcm(compFreq, contribFreq));

      for (let y = 1; y <= years; y++) {
        if (compFreq === contribFreq) {
          const rStep = rate / compFreq;
          for (let s = 1; s <= compFreq; s++) {
            bal = bal * (1 + rStep) + contrib;
            totalContrib += contrib;
          }
        } else {
          let prevCompIdx = 0;
          let prevContribIdx = 0;
          for (let s = 1; s <= stepsPerYear; s++) {
            const curCompIdx = Math.floor((s * compFreq) / stepsPerYear);
            if (curCompIdx > prevCompIdx) {
              bal *= Math.pow(1 + rate / compFreq, curCompIdx - prevCompIdx);
              prevCompIdx = curCompIdx;
            }
            const curContribIdx = Math.floor((s * contribFreq) / stepsPerYear);
            if (curContribIdx > prevContribIdx) {
              const deposit = contrib * (curContribIdx - prevContribIdx);
              bal += deposit;
              totalContrib += deposit;
              prevContribIdx = curContribIdx;
            }
          }
        }
        const cumInterest = Math.max(0, bal - totalContrib);
        rows.push([
          tr('Year {n}', { n: y }),
          fmtMoney(bal, cur, 2),
          fmtMoney(totalContrib, cur, 2),
          fmtMoney(cumInterest, cur, 2),
        ]);
        bars.push({ label: String(y), base: totalContrib, gain: cumInterest });
      }

      const interestEarned = Math.max(0, bal - totalContrib);
      const cPct = bal > 0 ? (totalContrib / bal) * 100 : 100;
      const mult = totalContrib > 0 ? (bal / totalContrib).toFixed(2) : '1.00';
      return {
        metrics: [
          { id: 'futureValue', label: 'Final balance', value: fmtMoney(bal, cur), highlight: true, hint: tr('{mult}x what you put in', { mult }) },
          { id: 'totalPrincipal', label: 'Total contributed', value: fmtMoney(totalContrib, cur) },
          { id: 'totalInterest', label: 'Interest earned', value: fmtMoney(interestEarned, cur), highlight: true },
        ],
        ratio: {
          title: 'Principal vs Compound Interest',
          primaryLabel: 'Contributions',
          primaryValue: fmtMoney(totalContrib, cur, 0),
          primaryPct: cPct,
          secondaryLabel: 'Interest Earned',
          secondaryValue: fmtMoney(interestEarned, cur, 0),
          secondaryPct: 100 - cPct,
        },
        chartSeries: {
          title: 'Growth',
          baseLabel: 'Contributions',
          gainLabel: 'Interest',
          bars: bars.slice(0, 30),
        },
        scheduleHeaders: ['Year', 'Balance', 'Contributed', 'Interest'],
        scheduleRows: rows,
      };
    }

    case 'simple-interest': {
      const p = pos(rawInputs.principal, 10000);
      const r = pos(rawInputs.rate, 6) / 100;
      const tVal = pos(rawInputs.duration, 3);
      const unit = String(rawInputs.durationUnit || 'years');
      const years = unit === 'months' ? tVal / 12 : unit === 'days' ? tVal / 365 : tVal;
      const interest = p * r * years;
      const total = p + interest;
      const pPct = total > 0 ? (p / total) * 100 : 100;
      return {
        metrics: [
          { id: 'totalAmount', label: 'Maturity Value', value: fmtMoney(total, cur), highlight: true },
          { id: 'interest', label: 'Simple Interest', value: fmtMoney(interest, cur), highlight: true },
          { id: 'principal', label: 'Principal', value: fmtMoney(p, cur) },
          { id: 'effectiveYears', label: 'Duration (Years)', value: fmtNum(years, 2) },
        ],
        ratio: {
          title: 'Principal vs Interest',
          primaryLabel: 'Principal',
          primaryValue: fmtMoney(p, cur, 0),
          primaryPct: pPct,
          secondaryLabel: 'Interest',
          secondaryValue: fmtMoney(interest, cur, 0),
          secondaryPct: 100 - pPct,
        },
      };
    }

    case 'loan-calculator':
    case 'emi-calculator': {
      const p = pos(rawInputs.principal, slug === 'emi-calculator' ? 500000 : 25000);
      const annualRate = pos(rawInputs.rate, slug === 'emi-calculator' ? 9 : 6.5);
      const termVal = Math.max(1, pos(rawInputs.term, slug === 'emi-calculator' ? 5 : 60));
      const termUnit = String(rawInputs.termUnit || (slug === 'emi-calculator' ? 'years' : 'months'));
      const totalMonths = Math.min(600, Math.round(termUnit === 'years' ? termVal * 12 : termVal));
      const extraMonthly = slug === 'loan-calculator' ? pos(rawInputs.extraPayment, 0) : 0;

      const mr = annualRate / 100 / 12;
      const baseMonthly =
        mr === 0
          ? p / totalMonths
          : (p * (mr * Math.pow(1 + mr, totalMonths))) / (Math.pow(1 + mr, totalMonths) - 1);

      let bal = p;
      let totalPaid = 0;
      let totalInt = 0;
      let monthsTaken = 0;
      const rows: (string | number)[][] = [];

      for (let m = 1; m <= totalMonths && bal > 0.01; m++) {
        const interest = bal * mr;
        const payment = Math.min(bal + interest, baseMonthly + extraMonthly);
        const principalPaid = payment - interest;
        bal = Math.max(0, bal - principalPaid);
        totalPaid += payment;
        totalInt += interest;
        monthsTaken = m;
        if (m <= 24 || m % 12 === 0 || bal <= 0.01) {
          rows.push([
            tr('Month {n}', { n: m }),
            fmtMoney(payment, cur),
            fmtMoney(principalPaid, cur),
            fmtMoney(interest, cur),
            fmtMoney(bal, cur),
          ]);
        }
      }

      const baselineTotalInt = Math.max(0, baseMonthly * totalMonths - p);
      const interestSaved = Math.max(0, baselineTotalInt - totalInt);
      const pPct = totalPaid > 0 ? (p / totalPaid) * 100 : 100;

      return {
        metrics: [
          { id: 'monthlyPayment', label: slug === 'emi-calculator' ? 'Monthly EMI' : 'Monthly Payment', value: fmtMoney(baseMonthly, cur), highlight: true },
          { id: 'totalInterest', label: 'Total Interest', value: fmtMoney(totalInt, cur), highlight: true },
          { id: 'totalPayable', label: 'Total Repayment', value: fmtMoney(totalPaid, cur) },
          extraMonthly > 0
            ? { id: 'saved', label: 'Interest Saved', value: fmtMoney(interestSaved, cur), hint: tr('{n} mo earlier', { n: totalMonths - monthsTaken }) }
            : { id: 'months', label: 'Payoff Duration', value: tr('{n} mo', { n: monthsTaken }) },
        ],
        ratio: {
          title: 'Principal vs Total Interest',
          primaryLabel: 'Principal',
          primaryValue: fmtMoney(p, cur, 0),
          primaryPct: pPct,
          secondaryLabel: 'Interest',
          secondaryValue: fmtMoney(totalInt, cur, 0),
          secondaryPct: 100 - pPct,
        },
        scheduleHeaders: ['Month', 'Payment', 'Principal', 'Interest', 'Remaining Balance'],
        scheduleRows: rows,
      };
    }

    case 'mortgage-calculator': {
      const homePrice = pos(rawInputs.homePrice, 400000);
      const downPct = Math.min(99, pos(rawInputs.downPaymentPct, 20));
      const downAmt = homePrice * (downPct / 100);
      const principal = Math.max(0, homePrice - downAmt);
      const annualRate = pos(rawInputs.rate, 6.25);
      const years = Math.min(50, Math.max(1, pos(rawInputs.years, 30)));
      const propTaxAnnual = pos(rawInputs.propertyTax, 4800);
      const insuranceAnnual = pos(rawInputs.insurance, 1500);
      const hoaMonthly = pos(rawInputs.hoa, 0);
      const pmiMonthly = downPct < 20 ? (principal * 0.005) / 12 : 0;

      const nMonths = Math.round(years * 12);
      const mr = annualRate / 100 / 12;
      const monthlyPI =
        mr === 0
          ? principal / nMonths
          : (principal * (mr * Math.pow(1 + mr, nMonths))) / (Math.pow(1 + mr, nMonths) - 1);
      const monthlyTaxIns = propTaxAnnual / 12 + insuranceAnnual / 12 + hoaMonthly + pmiMonthly;
      const totalMonthly = monthlyPI + monthlyTaxIns;

      let bal = principal;
      let totalInt = 0;
      const rows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];
      for (let y = 1; y <= years && bal > 0.01; y++) {
        let yPrin = 0;
        let yInt = 0;
        for (let m = 0; m < 12 && bal > 0.01; m++) {
          const int = bal * mr;
          const pay = Math.min(bal + int, monthlyPI);
          yInt += int;
          yPrin += pay - int;
          bal = Math.max(0, bal - (pay - int));
        }
        totalInt += yInt;
        rows.push([tr('Year {n}', { n: y }), fmtMoney(yPrin, cur, 0), fmtMoney(yInt, cur, 0), fmtMoney(bal, cur, 0)]);
        bars.push({ label: String(y), base: yPrin, gain: yInt });
      }

      const totalLoanCost = principal + totalInt;
      const pPct = totalLoanCost > 0 ? (principal / totalLoanCost) * 100 : 100;
      return {
        metrics: [
          { id: 'totalMonthly', label: 'Total monthly (PITI)', value: fmtMoney(totalMonthly, cur), highlight: true, hint: tr('P&I {pi} + Escrow {esc}', { pi: fmtMoney(monthlyPI, cur), esc: fmtMoney(monthlyTaxIns, cur) }) },
          { id: 'loanAmount', label: 'Loan principal', value: fmtMoney(principal, cur) },
          { id: 'totalInterest', label: 'Lifetime interest', value: fmtMoney(totalInt, cur) },
          { id: 'downAmount', label: 'Down payment', value: fmtMoney(downAmt, cur) },
        ],
        ratio: {
          title: 'Loan Principal vs Lifetime Interest',
          primaryLabel: 'Principal',
          primaryValue: fmtMoney(principal, cur, 0),
          primaryPct: pPct,
          secondaryLabel: 'Interest',
          secondaryValue: fmtMoney(totalInt, cur, 0),
          secondaryPct: 100 - pPct,
        },
        chartSeries: {
          title: 'Annual Principal vs Interest',
          baseLabel: 'Principal',
          gainLabel: 'Interest',
          bars: bars.slice(0, 30),
        },
        scheduleHeaders: ['Year', 'Annual Principal', 'Annual Interest', 'Year-End Balance'],
        scheduleRows: rows,
      };
    }

    case 'sip-calculator': {
      const monthly = pos(rawInputs.monthlyInvestment, 500);
      const rate = pos(rawInputs.rate, 12) / 100;
      const years = Math.min(60, Math.max(1, Math.round(n(rawInputs.years, 15))));
      const stepUp = pos(rawInputs.stepUp, 0) / 100;

      const mr = rate / 12;
      let bal = 0;
      let invested = 0;
      let currentMonthly = monthly;
      const rows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];

      for (let y = 1; y <= years; y++) {
        for (let m = 0; m < 12; m++) {
          bal = (bal + currentMonthly) * (1 + mr);
          invested += currentMonthly;
        }
        const yGain = Math.max(0, bal - invested);
        rows.push([tr('Year {n}', { n: y }), fmtMoney(bal, cur, 0), fmtMoney(invested, cur, 0), fmtMoney(yGain, cur, 0)]);
        bars.push({ label: String(y), base: invested, gain: yGain });
        currentMonthly = currentMonthly * (1 + stepUp);
      }
      const gain = Math.max(0, bal - invested);
      const invPct = bal > 0 ? (invested / bal) * 100 : 100;

      return {
        metrics: [
          { id: 'maturityValue', label: 'Estimated value', value: fmtMoney(bal, cur), highlight: true, hint: tr('{mult}x total invested', { mult: invested > 0 ? (bal / invested).toFixed(2) : '1.00' }) },
          { id: 'investedAmount', label: 'Total invested', value: fmtMoney(invested, cur) },
          { id: 'wealthGained', label: 'Estimated returns', value: fmtMoney(gain, cur), highlight: true },
        ],
        ratio: {
          title: 'Invested Capital vs Wealth Gain',
          primaryLabel: 'Invested',
          primaryValue: fmtMoney(invested, cur, 0),
          primaryPct: invPct,
          secondaryLabel: 'Returns',
          secondaryValue: fmtMoney(gain, cur, 0),
          secondaryPct: 100 - invPct,
        },
        chartSeries: {
          title: 'SIP Growth',
          baseLabel: 'Invested',
          gainLabel: 'Returns',
          bars: bars.slice(0, 30),
        },
        scheduleHeaders: ['Year', 'Portfolio Value', 'Invested', 'Gain'],
        scheduleRows: rows,
      };
    }

    case 'cagr-calculator': {
      const begin = Math.max(0.01, pos(rawInputs.beginValue, 10000));
      const end = pos(rawInputs.endValue, 25000);
      const years = Math.max(0.1, pos(rawInputs.years, 5));
      const cagr = (Math.pow(end / begin, 1 / years) - 1) * 100;
      const absReturn = ((end - begin) / begin) * 100;
      const netGain = end - begin;
      const rows: (string | number)[][] = [];
      const wholeYrs = Math.min(30, Math.max(1, Math.ceil(years)));
      for (let y = 1; y <= wholeYrs; y++) {
        const val = begin * Math.pow(1 + cagr / 100, y);
        rows.push([tr('Year {n}', { n: y }), fmtMoney(val, cur), fmtPct((val / begin - 1) * 100, 1)]);
      }
      return {
        metrics: [
          { id: 'cagr', label: 'CAGR (Annualized)', value: fmtPct(cagr, 2), highlight: true },
          { id: 'absReturn', label: 'Total Return %', value: fmtPct(absReturn, 1) },
          { id: 'netGain', label: 'Net Gain / Loss', value: fmtMoney(netGain, cur), highlight: true },
          { id: 'multiple', label: 'Growth Multiple', value: `${(end / begin).toFixed(2)}x` },
        ],
        scheduleHeaders: ['Year', 'Implied Value', 'Cumulative Growth'],
        scheduleRows: rows,
      };
    }

    case 'inflation-calculator': {
      const amount = pos(rawInputs.amount, 10000);
      const infRate = pos(rawInputs.rate, 3.5) / 100;
      const years = Math.min(80, Math.max(1, Math.round(n(rawInputs.years, 10))));
      const futureCost = amount * Math.pow(1 + infRate, years);
      const purchasingPower = amount / Math.pow(1 + infRate, years);
      const lossPct = ((amount - purchasingPower) / (amount || 1)) * 100;
      const rows: (string | number)[][] = [];
      for (let y = 1; y <= years; y++) {
        const fc = amount * Math.pow(1 + infRate, y);
        const pp = amount / Math.pow(1 + infRate, y);
        rows.push([tr('Year {n}', { n: y }), fmtMoney(fc, cur, 0), fmtMoney(pp, cur, 0)]);
      }
      return {
        metrics: [
          { id: 'futureCost', label: 'Future Equivalent Cost', value: fmtMoney(futureCost, cur), highlight: true },
          { id: 'purchasingPower', label: "Today's Purchasing Power", value: fmtMoney(purchasingPower, cur), highlight: true },
          { id: 'cumulativeInflation', label: 'Cumulative Inflation', value: fmtPct((Math.pow(1 + infRate, years) - 1) * 100, 1) },
          { id: 'valueErosion', label: 'Value Lost to Inflation', value: fmtPct(lossPct, 1) },
        ],
        scheduleHeaders: ['Year', 'Equivalent Future Cost', 'Real Purchasing Power'],
        scheduleRows: rows,
      };
    }

    case 'rule-of-72': {
      const mode = String(rawInputs.mode || 'rateToYears');
      const val = Math.max(0.01, pos(rawInputs.inputVal, 8));
      const r72 = 72 / val;
      const exact =
        mode === 'rateToYears'
          ? Math.log(2) / Math.log(1 + val / 100)
          : (Math.pow(2, 1 / val) - 1) * 100;
      return {
        metrics: [
          {
            id: 'r72',
            label: mode === 'rateToYears' ? 'Years to Double (Rule of 72)' : 'Rate Needed (Rule of 72)',
            value: mode === 'rateToYears' ? tr('{n} yrs', { n: r72.toFixed(2) }) : fmtPct(r72, 2),
            highlight: true,
          },
          {
            id: 'exact',
            label: mode === 'rateToYears' ? 'Exact Compounding Time' : 'Exact Annual Rate',
            value: mode === 'rateToYears' ? tr('{n} yrs', { n: exact.toFixed(2) }) : fmtPct(exact, 2),
            highlight: true,
          },
          { id: 'quadruple', label: '4x Milestone', value: mode === 'rateToYears' ? tr('{n} yrs', { n: (exact * 2).toFixed(1) }) : fmtPct(exact, 2) },
          { id: 'octuple', label: '8x Milestone', value: mode === 'rateToYears' ? tr('{n} yrs', { n: (exact * 3).toFixed(1) }) : fmtPct(exact, 2) },
        ],
      };
    }

    case 'profit-margin': {
      const mode = String(rawInputs.mode || 'costAndPrice');
      const cost = pos(rawInputs.cost, 60);
      let price = pos(rawInputs.price, 100);
      const targetMargin = Math.min(99.9, pos(rawInputs.targetMargin, 40));
      if (mode === 'costAndMargin') {
        price = cost / (1 - targetMargin / 100);
      }
      const profit = price - cost;
      const margin = price > 0 ? (profit / price) * 100 : 0;
      const markup = cost > 0 ? (profit / cost) * 100 : 0;
      const costPct = price > 0 ? Math.min(100, (cost / price) * 100) : 100;
      return {
        metrics: [
          { id: 'grossMargin', label: 'Profit Margin', value: fmtPct(margin, 2), highlight: true },
          { id: 'grossProfit', label: 'Gross Profit', value: fmtMoney(profit, cur), highlight: true },
          { id: 'sellingPrice', label: 'Selling Price', value: fmtMoney(price, cur) },
          { id: 'markupPct', label: 'Equivalent Markup', value: fmtPct(markup, 2) },
        ],
        ratio: {
          title: 'Cost vs Profit Breakdown',
          primaryLabel: 'Cost',
          primaryValue: fmtMoney(cost, cur),
          primaryPct: costPct,
          secondaryLabel: 'Profit',
          secondaryValue: fmtMoney(Math.max(0, profit), cur),
          secondaryPct: 100 - costPct,
        },
      };
    }

    case 'markup-calculator': {
      const cost = pos(rawInputs.cost, 60);
      const markupPct = pos(rawInputs.markup, 50);
      const profit = cost * (markupPct / 100);
      const sellingPrice = cost + profit;
      const marginPct = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;
      const costPct = sellingPrice > 0 ? (cost / sellingPrice) * 100 : 100;
      return {
        metrics: [
          { id: 'sellingPrice', label: 'Selling Price', value: fmtMoney(sellingPrice, cur), highlight: true },
          { id: 'grossProfit', label: 'Gross Profit', value: fmtMoney(profit, cur), highlight: true },
          { id: 'grossMargin', label: 'Gross Margin %', value: fmtPct(marginPct, 2) },
          { id: 'multiplier', label: 'Price Multiplier', value: `${(1 + markupPct / 100).toFixed(2)}x` },
        ],
        ratio: {
          title: 'Cost vs Markup Profit',
          primaryLabel: 'Unit Cost',
          primaryValue: fmtMoney(cost, cur),
          primaryPct: costPct,
          secondaryLabel: 'Profit',
          secondaryValue: fmtMoney(profit, cur),
          secondaryPct: 100 - costPct,
        },
      };
    }

    case 'break-even-calculator': {
      const fixed = pos(rawInputs.fixedCosts, 15000);
      const varCost = pos(rawInputs.variableCost, 25);
      const price = pos(rawInputs.sellingPrice, 65);
      const targetProfit = pos(rawInputs.targetProfit, 0);
      const cm = price - varCost;
      const cmRatio = price > 0 ? (cm / price) * 100 : 0;
      const beUnits = cm > 0 ? Math.ceil(fixed / cm) : 0;
      const beRevenue = cm > 0 ? (fixed / cm) * price : 0;
      const targetUnits = cm > 0 ? Math.ceil((fixed + targetProfit) / cm) : 0;
      return {
        metrics: [
          { id: 'beUnits', label: 'Break-Even Units', value: cm > 0 ? tr('{n} units', { n: beUnits.toLocaleString('en-US') }) : tr('N/A (Price <= Cost)'), highlight: true },
          { id: 'beRevenue', label: 'Break-Even Revenue', value: cm > 0 ? fmtMoney(beRevenue, cur) : 'N/A', highlight: true },
          { id: 'contribMargin', label: 'Contribution / Unit', value: fmtMoney(cm, cur), hint: tr('{pct} margin', { pct: fmtPct(cmRatio, 1) }) },
          { id: 'targetUnits', label: targetProfit > 0 ? 'Units for Target Profit' : 'CM Ratio', value: targetProfit > 0 ? tr('{n} units', { n: targetUnits.toLocaleString('en-US') }) : fmtPct(cmRatio, 1) },
        ],
      };
    }

    case 'revenue-calculator': {
      const startMrr = pos(rawInputs.mrr, 10000);
      const growth = n(rawInputs.monthlyGrowth, 8) / 100;
      const months = Math.min(60, Math.max(1, Math.round(n(rawInputs.months, 12))));
      let curMrr = startMrr;
      let cumulative = 0;
      const rows: (string | number)[][] = [];
      for (let m = 1; m <= months; m++) {
        cumulative += curMrr;
        rows.push([tr('Month {n}', { n: m }), fmtMoney(curMrr, cur, 0), fmtMoney(curMrr * 12, cur, 0), fmtMoney(cumulative, cur, 0)]);
        curMrr = Math.max(0, curMrr * (1 + growth));
      }
      const endingMrr = startMrr * Math.pow(1 + growth, Math.max(0, months - 1));
      return {
        metrics: [
          { id: 'endingMrr', label: tr('Month {n} MRR', { n: months }), value: fmtMoney(endingMrr, cur), highlight: true },
          { id: 'endingArr', label: 'Projected Annual Run-Rate', value: fmtMoney(endingMrr * 12, cur), highlight: true },
          { id: 'cumRevenue', label: 'Cumulative Period Revenue', value: fmtMoney(cumulative, cur) },
          { id: 'totalGrowth', label: 'Total MRR Change', value: fmtPct(startMrr > 0 ? ((endingMrr / startMrr) - 1) * 100 : 0, 1) },
        ],
        scheduleHeaders: ['Month', 'Monthly Revenue', 'Annualized Run-Rate', 'Cumulative Revenue'],
        scheduleRows: rows,
      };
    }

    case 'commission-calculator': {
      const sales = pos(rawInputs.sales, 50000);
      const rate = pos(rawInputs.rate, 8);
      const baseSalary = pos(rawInputs.baseSalary, 3000);
      const splitCost = Math.min(100, pos(rawInputs.deductionPct, 0));
      const grossComm = sales * (rate / 100);
      const netComm = grossComm * (1 - splitCost / 100);
      const totalPay = baseSalary + netComm;
      const bPct = totalPay > 0 ? (baseSalary / totalPay) * 100 : 0;
      return {
        metrics: [
          { id: 'commission', label: 'Commission Earned', value: fmtMoney(netComm, cur), highlight: true },
          { id: 'totalEarnings', label: 'Total Compensation', value: fmtMoney(totalPay, cur), highlight: true },
          { id: 'effectiveRate', label: 'Effective Rate on Sales', value: fmtPct(sales > 0 ? (netComm / sales) * 100 : 0, 2) },
          { id: 'baseSalary', label: 'Base Pay', value: fmtMoney(baseSalary, cur) },
        ],
        ratio: {
          title: 'Base Pay vs Commission',
          primaryLabel: 'Base Salary',
          primaryValue: fmtMoney(baseSalary, cur, 0),
          primaryPct: bPct,
          secondaryLabel: 'Commission',
          secondaryValue: fmtMoney(netComm, cur, 0),
          secondaryPct: 100 - bPct,
        },
      };
    }

    case 'freelance-rate-calculator': {
      const goal = pos(rawInputs.targetIncome, 90000);
      const expenses = pos(rawInputs.expenses, 8000);
      const taxPct = Math.min(60, pos(rawInputs.taxPct, 25)) / 100;
      const hrsPerWeek = Math.max(1, pos(rawInputs.hoursPerWeek, 30));
      const weeksOff = Math.min(50, pos(rawInputs.weeksOff, 4));

      const billableWeeks = Math.max(1, 52 - weeksOff);
      const billableHours = billableWeeks * hrsPerWeek;
      const preTaxGrossNeeded = goal / (1 - taxPct) + expenses;
      const hourly = preTaxGrossNeeded / billableHours;
      const daily = hourly * (hrsPerWeek / 5);
      const weekly = hourly * hrsPerWeek;
      return {
        metrics: [
          { id: 'hourlyRate', label: 'Required Hourly Rate', value: fmtMoney(hourly, cur), highlight: true },
          { id: 'dayRate', label: 'Equivalent Day Rate', value: fmtMoney(daily, cur), highlight: true },
          { id: 'weeklyRate', label: 'Weekly Billing Target', value: fmtMoney(weekly, cur) },
          { id: 'grossNeeded', label: 'Annual Gross Revenue Target', value: fmtMoney(preTaxGrossNeeded, cur), hint: tr('{n} billable hrs/yr', { n: billableHours }) },
        ],
      };
    }

    case 'salary-calculator': {
      const amount = pos(rawInputs.amount, 50);
      const freq = String(rawInputs.frequency || 'hourly');
      const hrsPerWeek = Math.max(1, pos(rawInputs.hoursPerWeek, 40));
      const weeksPerYear = Math.min(52, Math.max(1, pos(rawInputs.weeksPerYear, 52)));

      let annual = amount;
      if (freq === 'hourly') annual = amount * hrsPerWeek * weeksPerYear;
      else if (freq === 'daily') annual = amount * 5 * weeksPerYear;
      else if (freq === 'weekly') annual = amount * weeksPerYear;
      else if (freq === 'biweekly') annual = amount * (weeksPerYear / 2);
      else if (freq === 'monthly') annual = amount * 12;

      const hourly = annual / (hrsPerWeek * weeksPerYear);
      const daily = annual / (5 * weeksPerYear);
      const weekly = annual / weeksPerYear;
      const biweekly = weekly * 2;
      const monthly = annual / 12;

      return {
        metrics: [
          { id: 'annual', label: 'Annual Salary', value: fmtMoney(annual, cur), highlight: true },
          { id: 'monthly', label: 'Monthly Pay', value: fmtMoney(monthly, cur), highlight: true },
          { id: 'biweekly', label: 'Bi-Weekly Pay', value: fmtMoney(biweekly, cur) },
          { id: 'weekly', label: 'Weekly Pay', value: fmtMoney(weekly, cur) },
          { id: 'daily', label: 'Daily Rate', value: fmtMoney(daily, cur) },
          { id: 'hourly', label: 'Hourly Rate', value: fmtMoney(hourly, cur) },
        ],
      };
    }

    case 'roi-calculator': {
      const invested = Math.max(0.01, pos(rawInputs.invested, 10000));
      const returned = pos(rawInputs.returned, 16500);
      const years = Math.max(0.1, pos(rawInputs.years, 3));
      const netProfit = returned - invested;
      const simpleRoi = (netProfit / invested) * 100;
      const annualizedRoi = (Math.pow(returned / invested, 1 / years) - 1) * 100;
      return {
        metrics: [
          { id: 'roi', label: 'Total ROI', value: fmtPct(simpleRoi, 2), highlight: true },
          { id: 'netProfit', label: 'Net Gain / Loss', value: fmtMoney(netProfit, cur), highlight: true },
          { id: 'annualizedRoi', label: 'Annualized ROI', value: fmtPct(annualizedRoi, 2) },
          { id: 'multiple', label: 'Return Multiple', value: `${(returned / invested).toFixed(2)}x` },
        ],
      };
    }

    case 'conversion-rate': {
      const visitors = Math.max(1, pos(rawInputs.visitors, 12000));
      const conversions = pos(rawInputs.conversions, 360);
      const totalRevenue = pos(rawInputs.revenue, 18000);
      const adSpend = pos(rawInputs.spend, 2400);
      const cvr = (conversions / visitors) * 100;
      const rpv = totalRevenue / visitors;
      const cpa = conversions > 0 ? adSpend / conversions : 0;
      const roas = adSpend > 0 ? totalRevenue / adSpend : 0;
      return {
        metrics: [
          { id: 'cvr', label: 'Conversion Rate (CVR)', value: fmtPct(cvr, 2), highlight: true },
          { id: 'cpa', label: 'Cost Per Acquisition (CPA)', value: fmtMoney(cpa, cur), highlight: true },
          { id: 'rpv', label: 'Revenue / Visitor', value: fmtMoney(rpv, cur) },
          { id: 'roas', label: 'ROAS Multiple', value: `${roas.toFixed(2)}x` },
        ],
      };
    }

    case 'ctr-calculator': {
      const impressions = Math.max(1, pos(rawInputs.impressions, 50000));
      const clicks = pos(rawInputs.clicks, 1250);
      const ctr = (clicks / impressions) * 100;
      return {
        metrics: [
          { id: 'ctr', label: 'Click-Through Rate (CTR)', value: fmtPct(ctr, 2), highlight: true },
          { id: 'clicksPer1k', label: 'Clicks per 1,000 Impr.', value: fmtNum(ctr * 10, 1) },
          { id: 'nonClicks', label: 'Unclicked Impressions', value: Math.max(0, impressions - clicks).toLocaleString('en-US') },
        ],
      };
    }

    case 'cpm-calculator': {
      const spend = pos(rawInputs.spend, 1500);
      const impressions = Math.max(1, pos(rawInputs.impressions, 250000));
      const cpm = (spend / impressions) * 1000;
      return {
        metrics: [
          { id: 'cpm', label: 'Cost Per Mille (CPM)', value: fmtMoney(cpm, cur), highlight: true },
          { id: 'costPerImp', label: 'Cost Per Impression', value: fmtMoney(spend / impressions, cur, 4) },
          { id: 'imprPerDollar', label: 'Impressions per Unit Currency', value: fmtNum(spend > 0 ? impressions / spend : 0, 0) },
        ],
      };
    }

    case 'cpc-calculator': {
      const spend = pos(rawInputs.spend, 1200);
      const clicks = Math.max(1, pos(rawInputs.clicks, 600));
      const convRate = pos(rawInputs.convRate, 3) / 100;
      const cpc = spend / clicks;
      const estConversions = clicks * convRate;
      const estCpa = estConversions > 0 ? spend / estConversions : 0;
      return {
        metrics: [
          { id: 'cpc', label: 'Cost Per Click (CPC)', value: fmtMoney(cpc, cur), highlight: true },
          { id: 'estConv', label: 'Estimated Conversions', value: fmtNum(estConversions, 1) },
          { id: 'estCpa', label: 'Implied CPA', value: fmtMoney(estCpa, cur), highlight: true },
        ],
      };
    }

    case 'discount-calculator': {
      const price = pos(rawInputs.price, 120);
      const disc1 = Math.min(100, pos(rawInputs.discount1, 25));
      const disc2 = Math.min(100, pos(rawInputs.discount2, 0));
      const taxPct = pos(rawInputs.taxPct, 0);

      const after1 = price * (1 - disc1 / 100);
      const after2 = after1 * (1 - disc2 / 100);
      const taxAmt = after2 * (taxPct / 100);
      const finalTotal = after2 + taxAmt;
      const saved = price - after2;
      const effDisc = price > 0 ? (saved / price) * 100 : 0;
      return {
        metrics: [
          { id: 'finalPrice', label: 'Final Payable Price', value: fmtMoney(finalTotal, cur), highlight: true },
          { id: 'youSave', label: 'Total Discount Saved', value: fmtMoney(saved, cur), highlight: true },
          { id: 'effDiscount', label: 'Effective Discount %', value: fmtPct(effDisc, 2) },
          { id: 'taxAmount', label: 'Sales Tax / VAT', value: fmtMoney(taxAmt, cur) },
        ],
      };
    }

    case 'unit-price': {
      const pA = pos(rawInputs.priceA, 4.99);
      const qA = Math.max(0.001, pos(rawInputs.qtyA, 500));
      const pB = pos(rawInputs.priceB, 8.49);
      const qB = Math.max(0.001, pos(rawInputs.qtyB, 1000));
      const unitLabel = String(rawInputs.unitLabel || 'g / ml / pcs');
      const uA = pA / qA;
      const uB = pB / qB;
      const uA100 = uA * 100;
      const uB100 = uB * 100;
      const cheaper = Math.abs(uA - uB) < 1e-9 ? tr('Tie') : uA < uB ? tr('Option A is Cheaper') : tr('Option B is Cheaper');
      const savingsPct = Math.max(uA, uB) > 0 ? ((Math.max(uA, uB) - Math.min(uA, uB)) / Math.max(uA, uB)) * 100 : 0;
      return {
        metrics: [
          { id: 'winner', label: 'Best Value', value: cheaper, highlight: true },
          { id: 'savings', label: 'Unit Savings', value: fmtPct(savingsPct, 1), highlight: true },
          { id: 'unitA', label: tr('Option A per 100 {unit}', { unit: tr(unitLabel) }), value: fmtMoney(uA100, cur, 3) },
          { id: 'unitB', label: tr('Option B per 100 {unit}', { unit: tr(unitLabel) }), value: fmtMoney(uB100, cur, 3) },
        ],
      };
    }

    case 'tip-calculator': {
      const bill = pos(rawInputs.bill, 85);
      const tipPct = pos(rawInputs.tipPct, 18);
      const taxPct = pos(rawInputs.taxPct, 0);
      const people = Math.max(1, Math.round(n(rawInputs.people, 2)));
      const taxAmt = bill * (taxPct / 100);
      const tipAmt = bill * (tipPct / 100);
      const grandTotal = bill + taxAmt + tipAmt;
      return {
        metrics: [
          { id: 'perPerson', label: 'Total Per Person', value: fmtMoney(grandTotal / people, cur), highlight: true },
          { id: 'grandTotal', label: 'Grand Total', value: fmtMoney(grandTotal, cur), highlight: true },
          { id: 'tipAmount', label: 'Tip Amount', value: fmtMoney(tipAmt, cur) },
          { id: 'tipPerPerson', label: 'Tip Per Person', value: fmtMoney(tipAmt / people, cur) },
        ],
      };
    }

    case 'working-days': {
      const startStr = String(rawInputs.startDate || new Date().toISOString().slice(0, 10));
      const endStr = String(rawInputs.endDate || new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10));
      const inclusive = String(rawInputs.inclusive || 'yes') !== 'no';
      const holidaysCount = Math.max(0, Math.round(n(rawInputs.holidays, 0)));

      const d1 = new Date(startStr + 'T00:00:00');
      const d2 = new Date(endStr + 'T00:00:00');
      if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) {
        return { metrics: [{ id: 'error', label: 'Status', value: tr('Enter valid dates'), highlight: true }] };
      }
      const start = d1 <= d2 ? d1 : d2;
      const end = d1 <= d2 ? d2 : d1;
      let totalDays = 0;
      let weekdays = 0;
      let weekends = 0;
      const curD = new Date(start.getTime());
      const limit = 20000;
      while ((inclusive ? curD <= end : curD < end) && totalDays < limit) {
        totalDays++;
        const day = curD.getDay();
        if (day === 0 || day === 6) weekends++;
        else weekdays++;
        curD.setDate(curD.getDate() + 1);
      }
      const netBusinessDays = Math.max(0, weekdays - holidaysCount);
      return {
        metrics: [
          { id: 'businessDays', label: 'Net Working Days', value: tr('{n} days', { n: netBusinessDays }), highlight: true },
          { id: 'calendarDays', label: 'Total Calendar Days', value: tr('{n} days', { n: totalDays }) },
          { id: 'weekendDays', label: 'Weekend Days', value: tr('{n} days', { n: weekends }) },
          { id: 'weeks', label: 'Equivalent Work Weeks', value: fmtNum(netBusinessDays / 5, 1) },
        ],
      };
    }

    case 'zakat-calculator': {
      const cash = pos(rawInputs.cash, 15000);
      const goldValue = pos(rawInputs.goldValue, 6000);
      const silverValue = pos(rawInputs.silverValue, 800);
      const investments = pos(rawInputs.investments, 12000);
      const businessAssets = pos(rawInputs.businessAssets, 5000);
      const liabilities = pos(rawInputs.liabilities, 3000);
      const nisab = pos(rawInputs.nisab, 750);

      const grossWealth = cash + goldValue + silverValue + investments + businessAssets;
      const netZakatable = Math.max(0, grossWealth - liabilities);
      const eligible = netZakatable >= nisab;
      const zakatDue = eligible ? netZakatable * 0.025 : 0;
      return {
        metrics: [
          { id: 'zakatDue', label: 'Total Zakat Due (2.5%)', value: fmtMoney(zakatDue, cur), highlight: true },
          { id: 'netWealth', label: 'Net Zakatable Wealth', value: fmtMoney(netZakatable, cur), highlight: true },
          { id: 'grossWealth', label: 'Total Zakatable Assets', value: fmtMoney(grossWealth, cur) },
          { id: 'nisabStatus', label: 'Nisab Status', value: eligible ? tr('Eligible (Above Nisab)') : tr('Below Nisab (Exempt)') },
        ],
      };
    }

    case 'amount-in-words': {
      const amt = pos(rawInputs.amount, 12450.75);
      const system = String(rawInputs.system || 'intl') === 'indian' ? 'indian' : 'intl';
      const { chequeWords, plainWords } = convertAmountToWords(amt, cur, system);
      return {
        metrics: [
          { id: 'formatted', label: 'Numeric Value', value: fmtMoney(amt, cur), highlight: true },
          { id: 'system', label: 'Numbering Format', value: system === 'indian' ? tr('Indian (Lakh / Crore)') : tr('International (Million / Billion)') },
        ],
        textOutput: `${chequeWords}\n(${plainWords})`,
      };
    }

    case 'payment-due-date-calculator': {
      const isoStart = String(rawInputs.invoiceDate || '2026-12-01');
      const terms = String(rawInputs.terms || 'net30');
      const customDays = Math.min(365, Math.max(0, Math.round(pos(rawInputs.customDays, 30))));
      const discountDays = Math.min(90, Math.max(0, Math.round(pos(rawInputs.earlyDiscountDays, 10))));
      const weekendRule = String(rawInputs.weekendRule || 'next_monday');

      const parseIsoUtc = (iso: string): Date => {
        const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (m) return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
        return new Date(Date.UTC(2026, 11, 1));
      };
      const addDaysUtc = (d: Date, days: number): Date =>
        new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + days));
      const endOfMonthUtc = (d: Date): Date =>
        new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0));
      const adjustWeekend = (d: Date): { date: Date; shifted: number } => {
        const dow = d.getUTCDay();
        if (weekendRule === 'next_monday') {
          if (dow === 6) return { date: addDaysUtc(d, 2), shifted: 2 };
          if (dow === 0) return { date: addDaysUtc(d, 1), shifted: 1 };
        } else if (weekendRule === 'prev_friday') {
          if (dow === 6) return { date: addDaysUtc(d, -1), shifted: -1 };
          if (dow === 0) return { date: addDaysUtc(d, -2), shifted: -2 };
        }
        return { date: d, shifted: 0 };
      };
      const computeDueForTerm = (inv: Date, termCode: string): Date => {
        if (termCode === 'eom') return endOfMonthUtc(inv);
        if (termCode === 'eom30') return addDaysUtc(endOfMonthUtc(inv), 30);
        const daysMap: Record<string, number> = {
          net7: 7,
          net10: 10,
          net15: 15,
          net30: 30,
          net45: 45,
          net60: 60,
          net90: 90,
          custom: customDays,
        };
        return addDaysUtc(inv, daysMap[termCode] ?? 30);
      };
      const fmtIso = (d: Date): string => d.toISOString().slice(0, 10);
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

      const invDate = parseIsoUtc(isoStart);
      const rawDue = computeDueForTerm(invDate, terms);
      const { date: finalDue, shifted } = adjustWeekend(rawDue);
      const effDays = Math.round((finalDue.getTime() - invDate.getTime()) / 86400000);
      const discRaw = addDaysUtc(invDate, discountDays);
      const discAdj = adjustWeekend(discRaw).date;
      const shiftHint =
        shifted === 0
          ? tr('Falls on {day}', { day: tr(dayNames[finalDue.getUTCDay()]) })
          : tr('Rolled {days}d off weekend ({day})', {
              days: Math.abs(shifted),
              day: tr(dayNames[finalDue.getUTCDay()]),
            });

      const presets: [string, string][] = [
        ['net7', tr('Net 7')],
        ['net15', tr('Net 15')],
        ['net30', tr('Net 30')],
        ['net45', tr('Net 45')],
        ['net60', tr('Net 60')],
        ['net90', tr('Net 90')],
        ['eom', tr('End of Month (EOM)')],
      ];

      return {
        metrics: [
          { id: 'dueDate', label: 'Payment Due Date', value: fmtIso(finalDue), highlight: true, hint: shiftHint },
          { id: 'netDays', label: 'Effective Payment Window', value: tr('{n} days', { n: effDays }), highlight: true },
          {
            id: 'discountDeadline',
            label: 'Early Discount Deadline',
            value: discountDays > 0 ? fmtIso(discAdj) : tr('None'),
            hint: discountDays > 0 ? tr('{n} days from invoice', { n: discountDays }) : '',
          },
          { id: 'weekday', label: 'Due Day of Week', value: tr(dayNames[finalDue.getUTCDay()]) },
        ],
        scheduleHeaders: ['Term Preset', 'Calendar Date', 'Adjusted Due Date', 'Total Days'],
        scheduleRows: presets.map(([code, lbl]) => {
          const cal = computeDueForTerm(invDate, code);
          const adj = adjustWeekend(cal).date;
          const totalD = Math.round((adj.getTime() - invDate.getTime()) / 86400000);
          return [lbl, fmtIso(cal), fmtIso(adj), tr('{n} days', { n: totalD })];
        }),
      };
    }

    case 'split-bill-calculator': {
      const subtotal = pos(rawInputs.subtotal, 180);
      const taxPct = pos(rawInputs.taxPct, 8.5);
      const tipPct = pos(rawInputs.tipPct, 18);
      const people = Math.min(50, Math.max(1, Math.round(pos(rawInputs.people, 4))));
      const tipBasis = String(rawInputs.tipOnTax || 'pre_tax');
      const splitMode = String(rawInputs.splitMode || 'equal');
      const primaryPct = Math.min(100, Math.max(0, pos(rawInputs.primarySharePct, 40)));

      const taxAmt = subtotal * (taxPct / 100);
      const tipBase = tipBasis === 'post_tax' ? subtotal + taxAmt : subtotal;
      const tipAmt = tipBase * (tipPct / 100);
      const grandTotal = subtotal + taxAmt + tipAmt;

      const equalShare = grandTotal / people;
      const primaryShare = splitMode === 'weighted' && people > 1 ? grandTotal * (primaryPct / 100) : equalShare;
      const otherShare = splitMode === 'weighted' && people > 1 ? (grandTotal - primaryShare) / (people - 1) : equalShare;

      const rows: (string | number)[][] = [];
      for (let i = 1; i <= people; i++) {
        const weight = i === 1 ? primaryShare / (grandTotal || 1) : otherShare / (grandTotal || 1);
        const shareTotal = i === 1 ? primaryShare : otherShare;
        rows.push([
          tr('Guest {n}', { n: i }),
          fmtPct(weight * 100, 1),
          fmtMoney(subtotal * weight, cur),
          fmtMoney((taxAmt + tipAmt) * weight, cur),
          fmtMoney(shareTotal, cur),
        ]);
      }

      const subShare = grandTotal > 0 ? (subtotal / grandTotal) * 100 : 100;
      return {
        metrics: [
          {
            id: 'perPerson',
            label: splitMode === 'weighted' && people > 1 ? 'Primary Payer Share' : 'Total Per Person',
            value: fmtMoney(primaryShare, cur),
            highlight: true,
            hint:
              splitMode === 'weighted' && people > 1
                ? tr('Remaining {n} pay {amt} each', { n: people - 1, amt: fmtMoney(otherShare, cur) })
                : undefined,
          },
          { id: 'grandTotal', label: 'Grand Total Bill', value: fmtMoney(grandTotal, cur), highlight: true },
          { id: 'tipAmount', label: 'Total Tip Amount', value: fmtMoney(tipAmt, cur), hint: tr('{pct} effective', { pct: fmtPct(tipPct, 1) }) },
          { id: 'taxAmount', label: 'Sales Tax Included', value: fmtMoney(taxAmt, cur) },
        ],
        ratio: {
          title: 'Bill Composition',
          primaryLabel: 'Base Bill',
          primaryValue: fmtMoney(subtotal, cur),
          primaryPct: subShare,
          secondaryLabel: 'Tax & Tip',
          secondaryValue: fmtMoney(taxAmt + tipAmt, cur),
          secondaryPct: 100 - subShare,
        },
        scheduleHeaders: ['Guest', 'Share %', 'Subtotal Share', 'Tax + Tip Share', 'Amount Due'],
        scheduleRows: rows,
      };
    }

    case 'paypal-fee-calculator': {
      const mode = String(rawInputs.mode || 'forward');
      const amount = pos(rawInputs.amount, 250);
      const feeTier = String(rawInputs.feeTier || 'checkout');
      const intlPct = pos(rawInputs.internationalPct, 0);

      const tierRates: Record<string, { pct: number; fixed: number; label: string }> = {
        checkout: { pct: 3.49, fixed: 0.49, label: 'PayPal Checkout / Venmo (3.49% + $0.49)' },
        card_std: { pct: 2.99, fixed: 0.49, label: 'Standard Card Checkout (2.99% + $0.49)' },
        card_api: { pct: 2.89, fixed: 0.29, label: 'Advanced Card API (2.89% + $0.29)' },
        pay_later: { pct: 4.99, fixed: 0.49, label: 'PayPal Pay Later (4.99% + $0.49)' },
        qr_over10: { pct: 1.9, fixed: 0.1, label: 'QR Code > $10 (1.90% + $0.10)' },
        qr_under10: { pct: 2.4, fixed: 0.05, label: 'QR Code <= $10 (2.40% + $0.05)' },
        charity: { pct: 1.99, fixed: 0.49, label: 'Registered Charity (1.99% + $0.49)' },
      };
      const tier = tierRates[feeTier] || tierRates.checkout;
      const totalPctRate = (tier.pct + intlPct) / 100;

      let grossCharge = 0;
      let totalFee = 0;
      let netPayout = 0;

      if (mode === 'reverse') {
        netPayout = amount;
        grossCharge = amount > 0 && totalPctRate < 0.99 ? (netPayout + tier.fixed) / (1 - totalPctRate) : 0;
        totalFee = Math.max(0, grossCharge - netPayout);
      } else {
        grossCharge = amount;
        totalFee = amount > 0 ? Math.min(amount, grossCharge * totalPctRate + tier.fixed) : 0;
        netPayout = Math.max(0, grossCharge - totalFee);
      }

      const effFeePct = grossCharge > 0 ? (totalFee / grossCharge) * 100 : 0;
      const netSharePct = grossCharge > 0 ? (netPayout / grossCharge) * 100 : 100;

      const sampleTiers = [50, 100, 250, 500, 1000, 5000];
      const rows = sampleTiers.map((g) => {
        const f = g * totalPctRate + tier.fixed;
        const nOut = Math.max(0, g - f);
        const revCharge = (g + tier.fixed) / (1 - totalPctRate);
        return [fmtMoney(g, cur), fmtMoney(f, cur), fmtMoney(nOut, cur), fmtMoney(revCharge, cur)];
      });

      return {
        metrics: [
          {
            id: 'primaryResult',
            label: mode === 'reverse' ? 'Amount to Invoice / Charge' : 'Net Payout Received',
            value: fmtMoney(mode === 'reverse' ? grossCharge : netPayout, cur),
            highlight: true,
          },
          { id: 'paypalFee', label: 'Total PayPal Fee', value: fmtMoney(totalFee, cur), highlight: true },
          { id: 'effectiveRate', label: 'Effective Fee Percentage', value: fmtPct(effFeePct, 2) },
          {
            id: 'counterpartAmount',
            label: mode === 'reverse' ? 'Target Net Kept' : 'Ask If Passing Fee to Buyer',
            value: fmtMoney(mode === 'reverse' ? netPayout : (amount + tier.fixed) / (1 - totalPctRate), cur),
          },
        ],
        ratio: {
          title: 'Gross Payment Split',
          primaryLabel: 'Net Payout',
          primaryValue: fmtMoney(netPayout, cur),
          primaryPct: netSharePct,
          secondaryLabel: 'PayPal Fees',
          secondaryValue: fmtMoney(totalFee, cur),
          secondaryPct: 100 - netSharePct,
        },
        scheduleHeaders: ['Reference Amount', 'Fee Deducted', 'Net Received', 'Charge to Net Amount'],
        scheduleRows: rows,
      };
    }

    case '401k-calculator': {
      const currentAge = Math.min(75, Math.max(18, Math.round(pos(rawInputs.currentAge, 32))));
      const retireAge = Math.min(80, Math.max(currentAge + 1, Math.round(pos(rawInputs.retireAge, 65))));
      const startBalance = pos(rawInputs.currentBalance, 45000);
      const salary = pos(rawInputs.annualSalary, 95000);
      const contribPct = Math.min(100, pos(rawInputs.contribPct, 10));
      const matchRatePct = pos(rawInputs.employerMatchPct, 100);
      const matchCapPct = pos(rawInputs.employerMatchCapPct, 4);
      const annualReturn = pos(rawInputs.annualReturn, 7.5);
      const taxYear = String(rawInputs.taxYear || '2026');
      const marginalTax = Math.min(50, pos(rawInputs.marginalTax, 22));

      const baseLimit = taxYear === '2025' ? 23500 : 24500;
      const catchUp50 = taxYear === '2025' ? 7500 : 8000;
      const catchUp60to63 = 11250; // SECURE 2.0 super catch-up limit
      const getIrsLimit = (age: number) => {
        if (age >= 60 && age <= 63) return baseLimit + catchUp60to63;
        if (age >= 50) return baseLimit + catchUp50;
        return baseLimit;
      };

      const totalYears = retireAge - currentAge;
      const rMonthly = annualReturn / 100 / 12;
      let balance = startBalance;
      let totalEmployee = 0;
      let totalEmployer = 0;
      const rows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];

      const yr1Cap = getIrsLimit(currentAge);
      const yr1EmpContrib = Math.min(salary * (contribPct / 100), yr1Cap);
      const annualTaxSaved = yr1EmpContrib * (marginalTax / 100);

      for (let yr = 1; yr <= totalYears; yr++) {
        const ageAtYear = currentAge + yr - 1;
        const annualCap = getIrsLimit(ageAtYear);
        const empAnnual = Math.min(salary * (contribPct / 100), annualCap);
        const matchAnnual = salary * (Math.min(contribPct, matchCapPct) / 100) * (matchRatePct / 100);
        const monthlyEmp = empAnnual / 12;
        const monthlyMatch = matchAnnual / 12;

        let yrInterest = 0;
        for (let m = 0; m < 12; m++) {
          const interest = balance * rMonthly;
          yrInterest += interest;
          balance = balance + interest + monthlyEmp + monthlyMatch;
        }
        totalEmployee += empAnnual;
        totalEmployer += matchAnnual;

        const totalPrincipal = startBalance + totalEmployee + totalEmployer;
        const totalGrowth = Math.max(0, balance - totalPrincipal);
        rows.push([
          tr('Age {n}', { n: ageAtYear + 1 }),
          fmtMoney(empAnnual, cur, 0),
          fmtMoney(matchAnnual, cur, 0),
          fmtMoney(yrInterest, cur, 0),
          fmtMoney(balance, cur, 0),
        ]);
        bars.push({ label: `${ageAtYear + 1}`, base: totalPrincipal, gain: totalGrowth });
      }

      const totalPrincipalAll = startBalance + totalEmployee + totalEmployer;
      const totalGrowthAll = Math.max(0, balance - totalPrincipalAll);
      const principalPct = balance > 0 ? (totalPrincipalAll / balance) * 100 : 100;

      return {
        metrics: [
          { id: 'projectedBalance', label: 'Projected 401(k) Balance', value: fmtMoney(balance, cur, 0), highlight: true },
          { id: 'totalMatch', label: 'Total Employer Match', value: fmtMoney(totalEmployer, cur, 0), highlight: true },
          { id: 'employeeContrib', label: 'Your Total Contributions', value: fmtMoney(totalEmployee, cur, 0) },
          {
            id: 'taxSavingsYr1',
            label: 'Year 1 Pre-Tax Savings',
            value: fmtMoney(annualTaxSaved, cur, 0),
            hint: tr('Annual IRS cap: {cap}', { cap: fmtMoney(yr1Cap, cur, 0) }),
          },
        ],
        ratio: {
          title: 'Retirement Nest Egg Composition',
          primaryLabel: 'Principal + Employer Match',
          primaryValue: fmtMoney(totalPrincipalAll, cur, 0),
          primaryPct: principalPct,
          secondaryLabel: 'Compound Growth',
          secondaryValue: fmtMoney(totalGrowthAll, cur, 0),
          secondaryPct: 100 - principalPct,
        },
        chartSeries: {
          title: '401(k) Balance Growth by Age',
          baseLabel: 'Contributions + Match',
          gainLabel: 'Investment Growth',
          bars,
        },
        scheduleHeaders: ['Age', 'Your Contribution', 'Employer Match', 'Annual Growth', 'Ending Balance'],
        scheduleRows: rows,
      };
    }

    case 'sales-tax-calculator': {
      const mode = String(rawInputs.mode || 'exclusive');
      const amount = pos(rawInputs.amount, 250);
      const stateRate = pos(rawInputs.taxRate, 8.25);
      const localRate = pos(rawInputs.localSurcharge, 0);
      const combinedRatePct = stateRate + localRate;
      const tRate = combinedRatePct / 100;

      const netPrice = mode === 'inclusive' ? amount / (1 + tRate) : amount;
      const taxAmt = mode === 'inclusive' ? amount - netPrice : netPrice * tRate;
      const totalPrice = netPrice + taxAmt;
      const netShare = totalPrice > 0 ? (netPrice / totalPrice) * 100 : 100;

      const qtys = [1, 2, 5, 10, 25, 100];
      return {
        metrics: [
          {
            id: 'primaryOut',
            label: mode === 'inclusive' ? 'Pre-Tax Base Price' : 'Total Tax-Included Price',
            value: fmtMoney(mode === 'inclusive' ? netPrice : totalPrice, cur),
            highlight: true,
          },
          { id: 'salesTax', label: 'Sales Tax Amount', value: fmtMoney(taxAmt, cur), highlight: true },
          { id: 'combinedRate', label: 'Combined Tax Rate', value: fmtPct(combinedRatePct, 3) },
          {
            id: 'counterpartOut',
            label: mode === 'inclusive' ? 'Total Receipt Amount' : 'Pre-Tax Net Price',
            value: fmtMoney(mode === 'inclusive' ? totalPrice : netPrice, cur),
          },
        ],
        ratio: {
          title: 'Receipt Breakdown',
          primaryLabel: 'Pre-Tax Subtotal',
          primaryValue: fmtMoney(netPrice, cur),
          primaryPct: netShare,
          secondaryLabel: 'Sales Tax',
          secondaryValue: fmtMoney(taxAmt, cur),
          secondaryPct: 100 - netShare,
        },
        scheduleHeaders: ['Quantity', 'Pre-Tax Subtotal', 'Sales Tax', 'Grand Total'],
        scheduleRows: qtys.map((q) => [
          tr('{n} units', { n: q }),
          fmtMoney(netPrice * q, cur),
          fmtMoney(taxAmt * q, cur),
          fmtMoney(totalPrice * q, cur),
        ]),
      };
    }

    case 'amortization-calculator': {
      const principal = pos(rawInputs.principal, 300000);
      const annualRate = pos(rawInputs.rate, 6.5);
      const years = Math.min(40, Math.max(1, Math.round(pos(rawInputs.years, 30))));
      const extraMonthly = pos(rawInputs.extraMonthly, 200);
      const extraAnnual = pos(rawInputs.extraAnnual, 0);
      const viewMode = String(rawInputs.scheduleView || 'yearly');

      const maxMonths = years * 12;
      const r = annualRate / 100 / 12;
      const baseMonthly =
        r > 0 ? (principal * r * Math.pow(1 + r, maxMonths)) / (Math.pow(1 + r, maxMonths) - 1) : principal / maxMonths;
      const baseTotalInterest = Math.max(0, baseMonthly * maxMonths - principal);

      let bal = principal;
      let totalPaid = 0;
      let totalInt = 0;
      let actualMonths = 0;
      const monthlyRows: (string | number)[][] = [];
      const yearlyRows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];

      let yrPaid = 0;
      let yrPrin = 0;
      let yrInt = 0;

      for (let m = 1; m <= maxMonths && bal > 0.005; m++) {
        actualMonths = m;
        const interest = bal * r;
        const scheduledTotal = baseMonthly + extraMonthly + (m % 12 === 0 ? extraAnnual : 0);
        const payment = Math.min(bal + interest, scheduledTotal);
        const prinPaid = Math.max(0, payment - interest);
        bal = Math.max(0, bal - prinPaid);

        totalPaid += payment;
        totalInt += interest;
        yrPaid += payment;
        yrPrin += prinPaid;
        yrInt += interest;

        if (viewMode === 'monthly') {
          monthlyRows.push([
            tr('Month {n}', { n: m }),
            fmtMoney(payment, cur),
            fmtMoney(prinPaid, cur),
            fmtMoney(interest, cur),
            fmtMoney(bal, cur),
          ]);
        }

        if (m % 12 === 0 || bal <= 0.005) {
          const yrIdx = Math.ceil(m / 12);
          yearlyRows.push([
            tr('Year {n}', { n: yrIdx }),
            fmtMoney(yrPaid, cur, 0),
            fmtMoney(yrPrin, cur, 0),
            fmtMoney(yrInt, cur, 0),
            fmtMoney(bal, cur, 0),
          ]);
          bars.push({ label: `${yrIdx}`, base: principal - bal, gain: totalInt });
          yrPaid = 0;
          yrPrin = 0;
          yrInt = 0;
        }
      }

      const monthsSaved = Math.max(0, maxMonths - actualMonths);
      const interestSaved = Math.max(0, baseTotalInterest - totalInt);
      const prinPct = totalPaid > 0 ? (principal / totalPaid) * 100 : 100;
      const payoffYrs = (actualMonths / 12).toFixed(1);

      return {
        metrics: [
          {
            id: 'monthlyPayment',
            label: 'Base Monthly P&I',
            value: fmtMoney(baseMonthly, cur),
            highlight: true,
            hint: extraMonthly > 0 ? tr('Total monthly: {amt}', { amt: fmtMoney(baseMonthly + extraMonthly, cur) }) : undefined,
          },
          { id: 'interestSaved', label: 'Interest Saved by Extras', value: fmtMoney(interestSaved, cur, 0), highlight: true },
          { id: 'totalInterest', label: 'Total Interest Paid', value: fmtMoney(totalInt, cur, 0) },
          {
            id: 'payoffTime',
            label: 'Actual Payoff Time',
            value: tr('{yrs} yrs ({mos} mos)', { yrs: payoffYrs, mos: actualMonths }),
            hint: monthsSaved > 0 ? tr('{n} months faster', { n: monthsSaved }) : tr('On schedule'),
          },
        ],
        ratio: {
          title: 'Loan Payoff Ratio',
          primaryLabel: 'Principal',
          primaryValue: fmtMoney(principal, cur, 0),
          primaryPct: prinPct,
          secondaryLabel: 'Total Interest',
          secondaryValue: fmtMoney(totalInt, cur, 0),
          secondaryPct: 100 - prinPct,
        },
        chartSeries: {
          title: 'Principal Paid vs Cumulative Interest',
          baseLabel: 'Principal Repaid',
          gainLabel: 'Cumulative Interest',
          bars,
        },
        scheduleHeaders: [viewMode === 'monthly' ? 'Month' : 'Year', 'Total Payment', 'Principal', 'Interest', 'Remaining Balance'],
        scheduleRows: viewMode === 'monthly' ? monthlyRows : yearlyRows,
      };
    }

    case 'retirement-calculator': {
      const currentAge = Math.min(80, Math.max(18, Math.round(pos(rawInputs.currentAge, 35))));
      const retireAge = Math.min(85, Math.max(currentAge + 1, Math.round(pos(rawInputs.retireAge, 65))));
      const currentSavings = pos(rawInputs.currentSavings, 50000);
      const monthlyContrib = pos(rawInputs.monthlyContrib, 1200);
      const annualReturn = pos(rawInputs.annualReturn, 7.5);
      const inflationRate = pos(rawInputs.inflationRate, 2.5);
      const swr = Math.max(1, Math.min(12, pos(rawInputs.withdrawalRate, 4)));

      const years = retireAge - currentAge;
      const rMonthly = annualReturn / 100 / 12;
      const inflFactor = 1 + inflationRate / 100;

      let nominalBal = currentSavings;
      let totalContrib = currentSavings;
      const rows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];

      for (let yr = 1; yr <= years; yr++) {
        for (let m = 0; m < 12; m++) {
          nominalBal = nominalBal * (1 + rMonthly) + monthlyContrib;
        }
        totalContrib += monthlyContrib * 12;
        const realBal = nominalBal / Math.pow(inflFactor, yr);
        const growthOnly = Math.max(0, nominalBal - totalContrib);
        rows.push([
          tr('Age {n}', { n: currentAge + yr }),
          fmtMoney(totalContrib, cur, 0),
          fmtMoney(growthOnly, cur, 0),
          fmtMoney(nominalBal, cur, 0),
          fmtMoney(realBal, cur, 0),
        ]);
        bars.push({ label: `${currentAge + yr}`, base: totalContrib, gain: growthOnly });
      }

      const finalRealBal = nominalBal / Math.pow(inflFactor, years);
      const monthlyIncomeToday = (finalRealBal * (swr / 100)) / 12;
      const monthlyIncomeNominal = (nominalBal * (swr / 100)) / 12;
      const contribShare = nominalBal > 0 ? (totalContrib / nominalBal) * 100 : 100;

      return {
        metrics: [
          {
            id: 'realNestEgg',
            label: 'Nest Egg (Today’s Purchasing Power)',
            value: fmtMoney(finalRealBal, cur, 0),
            highlight: true,
            hint: tr('Nominal future balance: {amt}', { amt: fmtMoney(nominalBal, cur, 0) }),
          },
          {
            id: 'monthlyIncomeToday',
            label: 'Safe Monthly Income (Today’s Dollars)',
            value: fmtMoney(monthlyIncomeToday, cur, 0),
            highlight: true,
            hint: tr('{pct} withdrawal rate', { pct: fmtPct(swr, 1) }),
          },
          { id: 'monthlyIncomeNominal', label: 'Future Nominal Monthly Income', value: fmtMoney(monthlyIncomeNominal, cur, 0) },
          { id: 'totalContributions', label: 'Total Cash Contributed', value: fmtMoney(totalContrib, cur, 0) },
        ],
        ratio: {
          title: 'Future Balance Composition',
          primaryLabel: 'Total Contributions',
          primaryValue: fmtMoney(totalContrib, cur, 0),
          primaryPct: contribShare,
          secondaryLabel: 'Compound Growth',
          secondaryValue: fmtMoney(Math.max(0, nominalBal - totalContrib), cur, 0),
          secondaryPct: 100 - contribShare,
        },
        chartSeries: {
          title: 'Retirement Accumulation vs Contributions',
          baseLabel: 'Contributions',
          gainLabel: 'Compound Growth',
          bars,
        },
        scheduleHeaders: ['Age', 'Total Contributed', 'Investment Growth', 'Nominal Balance', 'Today’s Dollars'],
        scheduleRows: rows,
      };
    }

    case 'payment-calculator': {
      const mode = String(rawInputs.mode || 'solve_payment');
      const principal = pos(rawInputs.principal, 25000);
      const rate = pos(rawInputs.rate, 6.9);
      const termYears = Math.min(40, Math.max(0.5, pos(rawInputs.termYears, 5)));
      const targetMonthly = Math.max(1, pos(rawInputs.monthlyPayment, 550));

      const r = rate / 100 / 12;
      let monthlyPay = 0;
      let totalMonths = 0;
      let cannotAmortize = false;

      if (mode === 'solve_term') {
        monthlyPay = targetMonthly;
        if (r === 0) {
          totalMonths = Math.ceil(principal / monthlyPay);
        } else if (monthlyPay <= principal * r) {
          cannotAmortize = true;
          totalMonths = 0;
        } else {
          const exactMonths = -Math.log(1 - (principal * r) / monthlyPay) / Math.log(1 + r);
          totalMonths = Math.max(1, Math.ceil(exactMonths - 1e-3));
        }
      } else {
        totalMonths = Math.max(1, Math.round(termYears * 12));
        monthlyPay = r > 0 ? (principal * r * Math.pow(1 + r, totalMonths)) / (Math.pow(1 + r, totalMonths) - 1) : principal / totalMonths;
      }

      let bal = principal;
      let totalInt = 0;
      let totalPaid = 0;
      const rows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];
      let yrPrin = 0;
      let yrInt = 0;

      if (!cannotAmortize && totalMonths > 0) {
        const capMonths = Math.min(480, totalMonths);
        for (let m = 1; m <= capMonths && bal > 0.005; m++) {
          const interest = bal * r;
          const pay = Math.min(bal + interest, monthlyPay);
          const prin = Math.max(0, pay - interest);
          bal = Math.max(0, bal - prin);
          totalPaid += pay;
          totalInt += interest;
          yrPrin += prin;
          yrInt += interest;
          if (m % 12 === 0 || bal <= 0.005) {
            const yr = Math.ceil(m / 12);
            rows.push([tr('Year {n}', { n: yr }), fmtMoney(yrPrin, cur, 0), fmtMoney(yrInt, cur, 0), fmtMoney(bal, cur, 0)]);
            bars.push({ label: `${yr}`, base: principal - bal, gain: totalInt });
            yrPrin = 0;
            yrInt = 0;
          }
        }
      }

      const prinPct = totalPaid > 0 ? (principal / totalPaid) * 100 : 100;
      const yrPart = Math.floor(totalMonths / 12);
      const moPart = totalMonths % 12;

      return {
        metrics: [
          {
            id: 'monthlyPayment',
            label: mode === 'solve_term' ? 'Monthly Payment Entered' : 'Required Monthly Payment',
            value: fmtMoney(monthlyPay, cur),
            highlight: true,
          },
          {
            id: 'payoffTerm',
            label: 'Payoff Time',
            value: cannotAmortize
              ? tr('Payment <= Monthly Interest')
              : tr('{yrs} yrs {mos} mos ({total} mos)', { yrs: yrPart, mos: moPart, total: totalMonths }),
            highlight: true,
          },
          { id: 'totalInterest', label: 'Total Interest Cost', value: cannotAmortize ? '∞' : fmtMoney(totalInt, cur) },
          { id: 'totalCost', label: 'Total Amount Paid', value: cannotAmortize ? '∞' : fmtMoney(totalPaid, cur) },
        ],
        ratio: cannotAmortize
          ? undefined
          : {
              title: 'Principal vs Interest',
              primaryLabel: 'Loan Principal',
              primaryValue: fmtMoney(principal, cur, 0),
              primaryPct: prinPct,
              secondaryLabel: 'Total Interest',
              secondaryValue: fmtMoney(totalInt, cur, 0),
              secondaryPct: 100 - prinPct,
            },
        chartSeries: cannotAmortize
          ? undefined
          : {
              title: 'Principal Repaid vs Interest Cost',
              baseLabel: 'Principal Repaid',
              gainLabel: 'Cumulative Interest',
              bars,
            },
        scheduleHeaders: ['Year', 'Principal Paid', 'Interest Paid', 'Ending Balance'],
        scheduleRows: rows,
      };
    }

    case 'investment-calculator': {
      const initial = pos(rawInputs.initial, 10000);
      const contrib = pos(rawInputs.contribution, 500);
      const freq = Math.max(1, Math.round(pos(rawInputs.frequency, 12))); // 12=monthly, 4=quarterly, 1=annual
      const annualReturn = pos(rawInputs.annualReturn, 8);
      const inflationRate = pos(rawInputs.inflationRate, 2.5);
      const years = Math.min(50, Math.max(1, Math.round(pos(rawInputs.years, 15))));

      const rPeriod = annualReturn / 100 / freq;
      const inflFactor = 1 + inflationRate / 100;
      let balance = initial;
      let contributed = initial;
      const rows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];

      for (let yr = 1; yr <= years; yr++) {
        for (let p = 0; p < freq; p++) {
          balance = balance * (1 + rPeriod) + contrib;
          contributed += contrib;
        }
        const gain = Math.max(0, balance - contributed);
        const realVal = balance / Math.pow(inflFactor, yr);
        rows.push([
          tr('Year {n}', { n: yr }),
          fmtMoney(contributed, cur, 0),
          fmtMoney(gain, cur, 0),
          fmtMoney(balance, cur, 0),
          fmtMoney(realVal, cur, 0),
        ]);
        bars.push({ label: `${yr}`, base: contributed, gain });
      }

      const finalGain = Math.max(0, balance - contributed);
      const realValueEnd = balance / Math.pow(inflFactor, years);
      const contribShare = balance > 0 ? (contributed / balance) * 100 : 100;

      return {
        metrics: [
          { id: 'endingValue', label: 'Projected Portfolio Value', value: fmtMoney(balance, cur, 0), highlight: true },
          { id: 'realValue', label: 'Inflation-Adjusted Value', value: fmtMoney(realValueEnd, cur, 0), highlight: true },
          { id: 'totalInvested', label: 'Total Capital Invested', value: fmtMoney(contributed, cur, 0) },
          {
            id: 'totalGain',
            label: 'Total Investment Profit',
            value: fmtMoney(finalGain, cur, 0),
            hint: contributed > 0 ? tr('{n}x return multiple', { n: (balance / contributed).toFixed(2) }) : undefined,
          },
        ],
        ratio: {
          title: 'Portfolio Breakdown',
          primaryLabel: 'Capital Invested',
          primaryValue: fmtMoney(contributed, cur, 0),
          primaryPct: contribShare,
          secondaryLabel: 'Investment Gain',
          secondaryValue: fmtMoney(finalGain, cur, 0),
          secondaryPct: 100 - contribShare,
        },
        chartSeries: {
          title: 'Portfolio Growth by Year',
          baseLabel: 'Total Invested',
          gainLabel: 'Compound Return',
          bars,
        },
        scheduleHeaders: ['Year', 'Total Invested', 'Total Gain', 'Nominal Balance', 'Today’s Purchasing Power'],
        scheduleRows: rows,
      };
    }

    case 'savings-calculator': {
      const mode = String(rawInputs.mode || 'future_value');
      const startBal = pos(rawInputs.startBalance, 5000);
      const inputMonthly = pos(rawInputs.monthlyDeposit, 400);
      const targetGoal = pos(rawInputs.targetGoal, 50000);
      const apyPct = pos(rawInputs.apy, 4.5);
      const years = Math.min(50, Math.max(1, Math.round(pos(rawInputs.years, 5))));
      const compFreq = Math.max(1, Math.round(pos(rawInputs.compounding, 12)));

      // Effective monthly rate equivalent for selected compounding frequency
      const rNominal = apyPct / 100;
      const rMonthly = rNominal > 0 ? Math.pow(1 + rNominal / compFreq, compFreq / 12) - 1 : 0;
      const totalMonths = years * 12;

      let monthlyDeposit = inputMonthly;
      if (mode === 'goal_seek') {
        const grownStart = startBal * Math.pow(1 + rMonthly, totalMonths);
        const remainingNeeded = Math.max(0, targetGoal - grownStart);
        if (rMonthly === 0) {
          monthlyDeposit = remainingNeeded / totalMonths;
        } else {
          const annuityFactor = (Math.pow(1 + rMonthly, totalMonths) - 1) / rMonthly;
          monthlyDeposit = annuityFactor > 0 ? remainingNeeded / annuityFactor : 0;
        }
      }

      let balance = startBal;
      let totalDeposited = startBal;
      const rows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];

      for (let yr = 1; yr <= years; yr++) {
        let yrInterest = 0;
        for (let m = 0; m < 12; m++) {
          const intr = balance * rMonthly;
          yrInterest += intr;
          balance = balance + intr + monthlyDeposit;
          totalDeposited += monthlyDeposit;
        }
        const totalInterest = Math.max(0, balance - totalDeposited);
        rows.push([
          tr('Year {n}', { n: yr }),
          fmtMoney(monthlyDeposit * 12, cur, 0),
          fmtMoney(yrInterest, cur, 0),
          fmtMoney(totalDeposited, cur, 0),
          fmtMoney(balance, cur, 0),
        ]);
        bars.push({ label: `${yr}`, base: totalDeposited, gain: totalInterest });
      }

      const interestEarned = Math.max(0, balance - totalDeposited);
      const depShare = balance > 0 ? (totalDeposited / balance) * 100 : 100;

      return {
        metrics: [
          {
            id: 'primaryResult',
            label: mode === 'goal_seek' ? 'Required Monthly Savings' : 'Total Future Savings',
            value: fmtMoney(mode === 'goal_seek' ? monthlyDeposit : balance, cur),
            highlight: true,
          },
          {
            id: 'secondaryResult',
            label: mode === 'goal_seek' ? 'Projected Final Balance' : 'Total Interest Earned',
            value: fmtMoney(mode === 'goal_seek' ? balance : interestEarned, cur),
            highlight: true,
          },
          { id: 'totalDeposited', label: 'Total Principal Deposited', value: fmtMoney(totalDeposited, cur) },
          { id: 'interestShare', label: 'Interest Share of Balance', value: fmtPct(100 - depShare, 1) },
        ],
        ratio: {
          title: 'Savings Growth Breakdown',
          primaryLabel: 'Total Deposits',
          primaryValue: fmtMoney(totalDeposited, cur, 0),
          primaryPct: depShare,
          secondaryLabel: 'Interest Earned',
          secondaryValue: fmtMoney(interestEarned, cur, 0),
          secondaryPct: 100 - depShare,
        },
        chartSeries: {
          title: 'Savings Balance Projection',
          baseLabel: 'Principal Deposited',
          gainLabel: 'Compound Interest',
          bars,
        },
        scheduleHeaders: ['Year', 'Annual Deposits', 'Interest Earned', 'Cumulative Principal', 'Ending Balance'],
        scheduleRows: rows,
      };
    }

    case 'auto-loan-calculator': {
      const vehiclePrice = pos(rawInputs.vehiclePrice, 35000);
      const downPayment = pos(rawInputs.downPayment, 5000);
      const tradeIn = pos(rawInputs.tradeIn, 3000);
      const salesTaxPct = pos(rawInputs.salesTaxPct, 7);
      const dealerFees = pos(rawInputs.dealerFees, 650);
      const apr = pos(rawInputs.apr, 6.2);
      const months = Math.min(96, Math.max(12, Math.round(pos(rawInputs.months, 60))));
      const tradeTaxCredit = String(rawInputs.tradeInTaxCredit || 'yes') === 'yes';

      const taxablePrice = tradeTaxCredit ? Math.max(0, vehiclePrice - tradeIn) : vehiclePrice;
      const salesTax = taxablePrice * (salesTaxPct / 100);
      const outTheDoorVehicle = vehiclePrice + salesTax + dealerFees;
      const loanPrincipal = Math.max(0, outTheDoorVehicle - downPayment - tradeIn);

      const r = apr / 100 / 12;
      const monthlyPayment =
        loanPrincipal > 0
          ? r > 0
            ? (loanPrincipal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
            : loanPrincipal / months
          : 0;

      const totalLoanPayments = monthlyPayment * months;
      const totalInterest = Math.max(0, totalLoanPayments - loanPrincipal);
      const totalOwnershipCost = outTheDoorVehicle + totalInterest;

      let bal = loanPrincipal;
      const rows: (string | number)[][] = [];
      const bars: { label: string; base: number; gain: number }[] = [];
      let yrPrin = 0;
      let yrInt = 0;
      let cumInt = 0;

      for (let m = 1; m <= months && bal > 0.005; m++) {
        const interest = bal * r;
        const pay = Math.min(bal + interest, monthlyPayment);
        const prin = Math.max(0, pay - interest);
        bal = Math.max(0, bal - prin);
        yrPrin += prin;
        yrInt += interest;
        cumInt += interest;
        if (m % 12 === 0 || m === months || bal <= 0.005) {
          const yrIdx = Math.ceil(m / 12);
          rows.push([tr('Year {n}', { n: yrIdx }), fmtMoney(yrPrin, cur, 0), fmtMoney(yrInt, cur, 0), fmtMoney(bal, cur, 0)]);
          bars.push({ label: `${yrIdx}`, base: loanPrincipal - bal, gain: cumInt });
          yrPrin = 0;
          yrInt = 0;
        }
      }

      const prinShare = totalLoanPayments > 0 ? (loanPrincipal / totalLoanPayments) * 100 : 100;
      return {
        metrics: [
          { id: 'monthlyPayment', label: 'Estimated Monthly Payment', value: fmtMoney(monthlyPayment, cur), highlight: true },
          { id: 'loanAmount', label: 'Total Amount Financed', value: fmtMoney(loanPrincipal, cur), highlight: true },
          { id: 'totalInterest', label: 'Total Loan Interest', value: fmtMoney(totalInterest, cur) },
          {
            id: 'outTheDoor',
            label: 'Total Cost (Price + Tax + Interest)',
            value: fmtMoney(totalOwnershipCost, cur),
            hint: tr('Sales tax: {amt}', { amt: fmtMoney(salesTax, cur) }),
          },
        ],
        ratio: {
          title: 'Loan Principal vs Interest',
          primaryLabel: 'Financed Principal',
          primaryValue: fmtMoney(loanPrincipal, cur, 0),
          primaryPct: prinShare,
          secondaryLabel: 'Total Interest',
          secondaryValue: fmtMoney(totalInterest, cur, 0),
          secondaryPct: 100 - prinShare,
        },
        chartSeries: {
          title: 'Auto Loan Payoff by Year',
          baseLabel: 'Principal Paid',
          gainLabel: 'Cumulative Interest',
          bars,
        },
        scheduleHeaders: ['Year', 'Principal Paid', 'Interest Paid', 'Ending Balance'],
        scheduleRows: rows,
      };
    }

    default:
      return { metrics: [] };
  }
}
