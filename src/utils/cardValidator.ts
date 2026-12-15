export interface CardNetworkRule {
  id: string;
  name: string;
  lengths: number[];
  cvvLength: number;
  grouping: number[];
  sampleBin: string;
}

export interface CardValidationResult {
  rawDigits: string;
  formatted: string;
  masked: string;
  digitCount: number;
  luhnValid: boolean;
  expectedCheckDigit: number;
  lengthValid: boolean;
  isValid: boolean;
  network: CardNetworkRule | null;
  miiCategory: string;
  isKnownTestCard: boolean;
  testNote: string;
}

const NETWORK_RULES: CardNetworkRule[] = [
  { id: 'amex', name: 'American Express', lengths: [15], cvvLength: 4, grouping: [4, 6, 5], sampleBin: '378282' },
  { id: 'diners', name: 'Diners Club International', lengths: [14, 16, 19], cvvLength: 3, grouping: [4, 6, 4, 5], sampleBin: '305693' },
  { id: 'jcb', name: 'JCB', lengths: [16, 17, 18, 19], cvvLength: 3, grouping: [4, 4, 4, 4, 3], sampleBin: '353011' },
  { id: 'rupay', name: 'RuPay', lengths: [16], cvvLength: 3, grouping: [4, 4, 4, 4], sampleBin: '608001' },
  { id: 'maestro', name: 'Maestro', lengths: [12, 13, 14, 15, 16, 17, 18, 19], cvvLength: 3, grouping: [4, 4, 4, 4, 3], sampleBin: '501838' },
  { id: 'discover', name: 'Discover', lengths: [16, 19], cvvLength: 3, grouping: [4, 4, 4, 4, 3], sampleBin: '601111' },
  { id: 'unionpay', name: 'UnionPay', lengths: [16, 17, 18, 19], cvvLength: 3, grouping: [4, 4, 4, 4, 3], sampleBin: '620000' },
  { id: 'mastercard', name: 'Mastercard', lengths: [16], cvvLength: 3, grouping: [4, 4, 4, 4], sampleBin: '555555' },
  { id: 'visa', name: 'Visa', lengths: [13, 16, 19], cvvLength: 3, grouping: [4, 4, 4, 4, 3], sampleBin: '411111' },
];

const KNOWN_TEST_PREFIXES: { prefix: string; note: string }[] = [
  { prefix: '4242424242424242', note: 'Stripe / Standard Sandbox Visa Test Card' },
  { prefix: '4000056655665556', note: 'Stripe Visa Sandbox Test Card' },
  { prefix: '4111111111111111', note: 'Standard Generic Visa Test Card' },
  { prefix: '5555555555554444', note: 'Standard Mastercard Sandbox Test Card' },
  { prefix: '5200828282828210', note: 'Mastercard Debit Sandbox Test Card' },
  { prefix: '378282246310005', note: 'American Express Sandbox Test Card' },
  { prefix: '371449635398431', note: 'American Express Sandbox Test Card' },
  { prefix: '6011111111111117', note: 'Discover Sandbox Test Card' },
  { prefix: '3530111333300000', note: 'JCB Sandbox Test Card' },
  { prefix: '30569309025904', note: 'Diners Club Sandbox Test Card' },
];

export const SANDBOX_TEST_CARDS = [
  { label: 'Visa (4242...)', number: '4242424242424242' },
  { label: 'Mastercard (5555...)', number: '5555555555554444' },
  { label: 'Amex (3782...)', number: '378282246310005' },
  { label: 'Discover (6011...)', number: '6011111111111117' },
  { label: 'JCB (3530...)', number: '3530111333300000' },
  { label: 'Diners (3056...)', number: '30569309025904' },
];

export function detectCardNetwork(digits: string): CardNetworkRule | null {
  if (!digits) return null;
  if (/^3[47]/.test(digits)) return NETWORK_RULES.find((r) => r.id === 'amex') || null;
  if (/^(30[0-5]|3095|36|3[89])/.test(digits)) return NETWORK_RULES.find((r) => r.id === 'diners') || null;
  if (/^(352[89]|35[3-8])/.test(digits)) return NETWORK_RULES.find((r) => r.id === 'jcb') || null;
  if (/^(60|6521|6522|81|82|508)/.test(digits) && !/^6011/.test(digits)) {
    return NETWORK_RULES.find((r) => r.id === 'rupay') || null;
  }
  if (/^(5018|5020|5038|5893|6304|6759|676[1-3])/.test(digits)) {
    return NETWORK_RULES.find((r) => r.id === 'maestro') || null;
  }
  if (/^(6011|65|64[4-9]|622(?:12[6-9]|1[3-9]\d|[2-8]\d\d|9[01]\d|92[0-5]))/.test(digits)) {
    return NETWORK_RULES.find((r) => r.id === 'discover') || null;
  }
  if (/^62/.test(digits)) return NETWORK_RULES.find((r) => r.id === 'unionpay') || null;
  if (/^(5[1-5]|222[1-9]|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)/.test(digits)) {
    return NETWORK_RULES.find((r) => r.id === 'mastercard') || null;
  }
  if (/^4/.test(digits)) return NETWORK_RULES.find((r) => r.id === 'visa') || null;
  return null;
}

export function computeLuhnSum(digits: string): number {
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = digits.charCodeAt(i) - 48;
    if (shouldDouble) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    shouldDouble = !shouldDouble;
  }
  return sum;
}

export function checkLuhn(digits: string): boolean {
  if (!/^\d{12,19}$/.test(digits)) return false;
  return computeLuhnSum(digits) % 10 === 0;
}

export function expectedLuhnCheckDigit(digits: string): number {
  if (!/^\d{2,}$/.test(digits)) return 0;
  const body = digits.slice(0, -1);
  // Compute Luhn weighted sum assuming trailing check digit is 0
  let sum = 0;
  let shouldDouble = true;
  for (let i = body.length - 1; i >= 0; i--) {
    let n = body.charCodeAt(i) - 48;
    if (shouldDouble) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    shouldDouble = !shouldDouble;
  }
  return (10 - (sum % 10)) % 10;
}

export function formatCardDigits(digits: string, grouping: number[] = [4, 4, 4, 4, 3]): string {
  const parts: string[] = [];
  let idx = 0;
  for (const g of grouping) {
    if (idx >= digits.length) break;
    parts.push(digits.slice(idx, idx + g));
    idx += g;
  }
  if (idx < digits.length) parts.push(digits.slice(idx));
  return parts.join(' ');
}

export function maskCardDigits(digits: string, grouping: number[] = [4, 4, 4, 4, 3]): string {
  if (digits.length <= 4) return digits;
  const masked = '•'.repeat(digits.length - 4) + digits.slice(-4);
  return formatCardDigits(masked, grouping);
}

export function getMiiCategory(firstDigit: string): string {
  switch (firstDigit) {
    case '1':
    case '2':
      return 'Airlines & Financial';
    case '3':
      return 'Travel & Entertainment';
    case '4':
    case '5':
      return 'Banking & Financial';
    case '6':
      return 'Merchandising & Banking';
    case '7':
      return 'Petroleum';
    case '8':
      return 'Healthcare & Telecommunications';
    case '9':
      return 'National Assignment';
    default:
      return 'ISO Standard / Unassigned';
  }
}

export function validateCardNumber(rawInput: string): CardValidationResult {
  const rawDigits = (rawInput || '').replace(/\D/g, '').slice(0, 19);
  const network = detectCardNetwork(rawDigits);
  const grouping = network ? network.grouping : [4, 4, 4, 4, 3];
  const digitCount = rawDigits.length;

  const lengthValid = network
    ? network.lengths.includes(digitCount)
    : digitCount >= 13 && digitCount <= 19;

  const luhnValid = checkLuhn(rawDigits);
  const expectedCheck = digitCount >= 2 ? expectedLuhnCheckDigit(rawDigits) : 0;
  const testMatch = KNOWN_TEST_PREFIXES.find((p) => rawDigits === p.prefix);

  return {
    rawDigits,
    formatted: formatCardDigits(rawDigits, grouping),
    masked: maskCardDigits(rawDigits, grouping),
    digitCount,
    luhnValid,
    expectedCheckDigit: expectedCheck,
    lengthValid,
    isValid: luhnValid && lengthValid,
    network,
    miiCategory: getMiiCategory(rawDigits[0] || ''),
    isKnownTestCard: Boolean(testMatch),
    testNote: testMatch ? testMatch.note : '',
  };
}

/** Generates a synthetic Luhn-valid test number matching the selected network prefix (QA/sandbox use only). */
export function generateTestCardNumber(networkId = 'visa'): string {
  const rule = NETWORK_RULES.find((r) => r.id === networkId) || NETWORK_RULES[NETWORK_RULES.length - 1];
  const targetLen = rule.lengths[0] === 13 ? 16 : rule.lengths[0];
  let digits = rule.sampleBin;
  while (digits.length < targetLen - 1) {
    digits += String(Math.floor(Math.random() * 10));
  }
  digits = digits.slice(0, targetLen - 1);
  const check = expectedLuhnCheckDigit(digits + '0');
  return digits + String(check);
}
