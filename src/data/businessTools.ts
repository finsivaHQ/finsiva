export type BusinessToolCategory =
  | 'business-docs'
  | 'business-finance'
  | 'personal-finance'
  | 'accounting-converters';

export type BusinessToolKind = 'calculator' | 'document' | 'converter' | 'utility';

export interface ToolInputField {
  id: string;
  label: string;
  type: 'number' | 'select' | 'date';
  defaultValue: string | number;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  options?: { value: string; label: string }[];
}

export interface BusinessDocConfig {
  docTitle: string;
  docPrefix: string;
  partyFromLabel: string;
  partyToLabel: string;
  defaultFromName: string;
  defaultToName: string;
  showTaxAndDiscount: boolean;
  showPrices: boolean;
  isTimesheet?: boolean;
  isExpenseReport?: boolean;
  isPackingSlip?: boolean;
  isCreditNote?: boolean;
  isProforma?: boolean;
  isPurchaseOrder?: boolean;
  badgeText?: string;
  extraFieldLabel?: string;
  extraFieldDefault?: string;
}

export interface AccountingConverterConfig {
  fromFormat: 'PDF' | 'CSV' | 'QBO' | 'OFX' | 'QFX' | 'IIF' | 'QIF';
  toFormat: 'XLSX' | 'CSV' | 'QBO' | 'QFX' | 'OFX' | 'PDF';
  acceptExt: string;
  sampleLabel: string;
  sampleContent: string;
}

export interface BusinessToolDef {
  slug: string;
  name: string;
  description: string;
  category: BusinessToolCategory;
  kind: BusinessToolKind;
  supportsCurrency?: boolean;
  inputs?: ToolInputField[];
  docConfig?: BusinessDocConfig;
  converterConfig?: AccountingConverterConfig;
  formulaSummary: string;
  howToUse: string[];
  faqs: { question: string; answer: string }[];
}

const SAMPLE_CSV = `Date,Description,Amount,Balance
2026-10-01,STRIPE PAYOUT SETTLEMENT,2450.00,14850.00
2026-10-03,AWS CLOUD SERVICES,-142.80,14707.20
2026-10-05,OFFICE SUPPLIES CO,-89.50,14617.70
2026-10-10,CLIENT RETAINER DEPOSIT,3200.00,17817.70
2026-10-14,ADOBE CREATIVE CLOUD,-59.99,17757.71`;

const SAMPLE_OFX = `OFXHEADER:100
DATA:OFXSGML
VERSION:102
SECURITY:NONE
ENCODING:UTF-8
<OFX>
<SIGNONMSGSRSV1><SONRS><STATUS><CODE>0<SEVERITY>INFO</STATUS><DTSERVER>20261015120000<LANGUAGE>ENG<FI><ORG>Finsiva Sample Bank<FID>1001</FI></SONRS></SIGNONMSGSRSV1>
<BANKMSGSRSV1><STMTTRNRS><TRNUID>1001<STMTRS><CURDEF>USD<BANKACCTFROM><BANKID>021000021<ACCTID>88421009<ACCTTYPE>CHECKING</BANKACCTFROM>
<BANKTRANLIST><DTSTART>20261001<DTEND>20261015
<STMTTRN><TRNTYPE>CREDIT<DTPOSTED>20261001<TRNAMT>2450.00<FITID>TXN1001<NAME>STRIPE PAYOUT<MEMO>Merchant settlement</STMTTRN>
<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20261003<TRNAMT>-142.80<FITID>TXN1002<NAME>AWS CLOUD SERVICES<MEMO>Monthly hosting</STMTTRN>
<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20261005<TRNAMT>-89.50<FITID>TXN1003<NAME>OFFICE SUPPLIES CO<MEMO>Paper & toner</STMTTRN>
<STMTTRN><TRNTYPE>CREDIT<DTPOSTED>20261010<TRNAMT>3200.00<FITID>TXN1004<NAME>CLIENT RETAINER<MEMO>Invoice #INV-204</STMTTRN>
</BANKTRANLIST><LEDGERBAL><BALAMT>5417.70<DTASOF>20261015</LEDGERBAL></STMTRS></STMTTRNRS></BANKMSGSRSV1>
</OFX>`;

const SAMPLE_QIF = `!Type:Bank
D10/01/2026
T2450.00
PSTRIPE PAYOUT
MOnline merchant settlement
^
D10/03/2026
T-142.80
PAWS CLOUD SERVICES
MHosting infrastructure
^
D10/05/2026
T-89.50
POFFICE SUPPLIES CO
N1042
^
D10/10/2026
T3200.00
PCLIENT RETAINER
MInvoice #INV-204
^`;

const SAMPLE_IIF = `!TRNS\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tDOCNUM\tMEMO
!SPL\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tMEMO
!ENDTRNS
TRNS\tDEPOSIT\t10/01/2026\tChecking\tStripe Payout\t2450.00\tDEP-101\tMerchant settlement
SPL\tDEPOSIT\t10/01/2026\tSales Income\tStripe Payout\t-2450.00\tMerchant settlement
ENDTRNS
TRNS\tCHECK\t10/03/2026\tChecking\tAWS Cloud\t-142.80\t1041\tCloud hosting
SPL\tCHECK\t10/03/2026\tHosting Expense\tAWS Cloud\t142.80\tCloud hosting
ENDTRNS
TRNS\tCHECK\t10/05/2026\tChecking\tOffice Supplies Co\t-89.50\t1042\tStationery
SPL\tCHECK\t10/05/2026\tOffice Expense\tOffice Supplies Co\t89.50\tStationery
ENDTRNS`;

const SAMPLE_STMT_TEXT = `2026-10-01 STRIPE PAYOUT SETTLEMENT 2,450.00 14,850.00
2026-10-03 AWS CLOUD DEBIT -142.80 14,707.20
2026-10-05 OFFICE SUPPLIES PAYMENT -89.50 14,617.70
2026-10-10 CLIENT RETAINER DEPOSIT 3,200.00 17,817.70
2026-10-14 SOFTWARE SUBSCRIPTION FEE -59.99 17,757.71`;

export const businessTools: BusinessToolDef[] = [
  // ==========================================================
  // GROUP 1: BUSINESS DOCUMENT & INVOICE GENERATORS (10 PDF tools + Amount in Words)
  // ==========================================================
  {
    slug: 'invoice-generator',
    name: 'Invoice Generator',
    description: 'Create clean, itemized client invoices with tax, discounts, and custom currency. Print or save directly to PDF in your browser.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: true,
    docConfig: {
      docTitle: 'INVOICE',
      docPrefix: 'INV-1001',
      partyFromLabel: 'From (Your Business)',
      partyToLabel: 'Bill To (Client)',
      defaultFromName: 'Acme Studio LLC\n120 Market St, Suite 400\nbilling@acmestudio.example',
      defaultToName: 'Northstar Holdings\n450 Lexington Ave\naccounts@northstar.example',
      showTaxAndDiscount: true,
      showPrices: true,
      extraFieldLabel: 'Payment Terms',
      extraFieldDefault: 'Net 15 Days',
    },
    formulaSummary: 'Invoice Total = Subtotal (Sum of Qty x Unit Price) - Discount + Tax (%) + Shipping.',
    howToUse: [
      'Enter your business details, client address, invoice number, and currency.',
      'Add or edit line items with quantities and unit prices.',
      'Adjust optional tax rate, discount, or shipping and click Print / Save PDF.',
    ],
    faqs: [
      { question: 'Is my invoice data uploaded to any server?', answer: 'No. Everything renders inside your browser and exports cleanly via your browser Print / Save as PDF dialog.' },
      { question: 'Can I customize currency and tax rates?', answer: 'Yes. Select from 14 major global currencies and enter any sales tax, VAT, or GST percentage.' },
    ],
  },
  {
    slug: 'receipt-generator',
    name: 'Receipt Generator',
    description: 'Generate verified payment receipts for customers with payment method, reference number, and printable PDF layout.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: true,
    docConfig: {
      docTitle: 'PAYMENT RECEIPT',
      docPrefix: 'RCPT-2048',
      partyFromLabel: 'Issued By (Merchant)',
      partyToLabel: 'Received From (Customer)',
      defaultFromName: 'Brightleaf Services\n24 Oakwood Ave\nhello@brightleaf.example',
      defaultToName: 'Jordan Ellis\n78 River Rd',
      showTaxAndDiscount: true,
      showPrices: true,
      badgeText: 'PAID IN FULL',
      extraFieldLabel: 'Payment Method',
      extraFieldDefault: 'Bank Transfer / Card',
    },
    formulaSummary: 'Total Paid = Subtotal - Discounts + Applicable Tax.',
    howToUse: [
      'Fill in merchant and payer details plus payment method and receipt number.',
      'List purchased goods or services and amounts.',
      'Click Print / Save PDF to download an instant customer receipt.',
    ],
    faqs: [
      { question: 'Can I mark a receipt as paid?', answer: 'Yes, the receipt header displays a clear PAID IN FULL confirmation badge and payment method line.' },
      { question: 'Does it support multiple currencies?', answer: 'Yes, all totals format cleanly across USD, EUR, GBP, INR, PKR, SGD, HKD, and more.' },
    ],
  },
  {
    slug: 'quote-generator',
    name: 'Quote & Estimate Generator',
    description: 'Build clear project price quotes and client estimates with expiration dates, itemized pricing, and instant PDF export.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: true,
    docConfig: {
      docTitle: 'PRICE QUOTE',
      docPrefix: 'QT-3012',
      partyFromLabel: 'Prepared By',
      partyToLabel: 'Prepared For (Client)',
      defaultFromName: 'Summit Digital Consulting\nhello@summit.example',
      defaultToName: 'Harbor Logistics\nprocurement@harbor.example',
      showTaxAndDiscount: true,
      showPrices: true,
      extraFieldLabel: 'Valid For',
      extraFieldDefault: '30 Days',
    },
    formulaSummary: 'Estimated Quote Total = Sum(Line Items) - Discount + Estimated Tax.',
    howToUse: [
      'Add your business name, client contact, quote ID, and validity period.',
      'Enter deliverable descriptions, quantities, and unit rates.',
      'Download as PDF or copy JSON to reuse the quote template.',
    ],
    faqs: [
      { question: 'How is a quote different from an invoice?', answer: 'A quote outlines estimated pricing and scope before work begins, whereas an invoice requests payment upon completion or milestones.' },
    ],
  },
  {
    slug: 'bill-generator',
    name: 'Simple Bill Generator',
    description: 'Draft a straightforward, compact customer bill in seconds with automatic subtotals, taxes, and PDF export.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: true,
    docConfig: {
      docTitle: 'CUSTOMER BILL',
      docPrefix: 'BILL-509',
      partyFromLabel: 'Biller / Vendor',
      partyToLabel: 'Customer',
      defaultFromName: 'City Hardware & Supply\n19 Pine Street',
      defaultToName: 'Walk-in / Commercial Account',
      showTaxAndDiscount: true,
      showPrices: true,
      extraFieldLabel: 'Due Status',
      extraFieldDefault: 'Due on Receipt',
    },
    formulaSummary: 'Bill Amount Due = Itemized Subtotal - Discount + Tax + Shipping.',
    howToUse: [
      'Enter biller and customer names along with line items.',
      'Verify calculated tax and net total in real time.',
      'Export cleanly via Print / Save PDF.',
    ],
    faqs: [
      { question: 'Does it work offline?', answer: 'Yes, once loaded, all calculations and print formatting work locally inside your browser.' },
    ],
  },
  {
    slug: 'expense-report',
    name: 'Expense Report Generator',
    description: 'Itemize employee and business expenses with dates, categories, totals, CSV export, and printable reimbursement PDF.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: true,
    docConfig: {
      docTitle: 'EXPENSE REPORT',
      docPrefix: 'EXP-2026-10',
      partyFromLabel: 'Employee / Claimant',
      partyToLabel: 'Company / Approver',
      defaultFromName: 'Alex Morgan · Product Team',
      defaultToName: 'Finance & Payroll Department',
      showTaxAndDiscount: false,
      showPrices: true,
      isExpenseReport: true,
      extraFieldLabel: 'Cost Center',
      extraFieldDefault: 'Travel & Operations',
    },
    formulaSummary: 'Total Reimbursement = Sum of all itemized expense amounts.',
    howToUse: [
      'Enter claimant name, department, and expense rows (date/merchant/amount).',
      'Export the line items as CSV for accounting or print to PDF for approval.',
    ],
    faqs: [
      { question: 'Can I export expense rows to Excel/CSV?', answer: 'Yes, click Export CSV right above the document preview to download all line items cleanly.' },
    ],
  },
  {
    slug: 'invoice-hours',
    name: 'Timesheet to Invoice',
    description: 'Convert logged project hours and hourly rates into a ready-to-send client invoice PDF automatically.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: true,
    docConfig: {
      docTitle: 'TIMESHEET INVOICE',
      docPrefix: 'TS-108',
      partyFromLabel: 'Contractor / Freelancer',
      partyToLabel: 'Client Billing Contact',
      defaultFromName: 'Samira Chen · Independent Consultant',
      defaultToName: 'Bluewave SaaS Inc.',
      showTaxAndDiscount: true,
      showPrices: true,
      isTimesheet: true,
      extraFieldLabel: 'Billing Period',
      extraFieldDefault: 'Oct 1 - Oct 15, 2026',
    },
    formulaSummary: 'Line Total = Logged Hours x Hourly Rate; Total = Sum(Line Totals) - Discount + Tax.',
    howToUse: [
      'List tasks or dates along with hours worked and hourly rate.',
      'Optional tax or retainer deductions compute live.',
      'Save as PDF or CSV for accounting.',
    ],
    faqs: [
      { question: 'Can different tasks use different hourly rates?', answer: 'Yes, each timesheet row lets you specify its own hours and rate independently.' },
    ],
  },
  {
    slug: 'purchase-order',
    name: 'Purchase Order Generator',
    description: 'Create official supplier Purchase Orders (POs) with order numbers, SKUs, shipping addresses, and printable PDF.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: true,
    docConfig: {
      docTitle: 'PURCHASE ORDER',
      docPrefix: 'PO-8840',
      partyFromLabel: 'Buyer (Ship To)',
      partyToLabel: 'Vendor / Supplier',
      defaultFromName: 'Vanguard Retail Ops\n700 Warehouse Blvd',
      defaultToName: 'Pacific Wholesale Group',
      showTaxAndDiscount: true,
      showPrices: true,
      isPurchaseOrder: true,
      extraFieldLabel: 'Delivery Method',
      extraFieldDefault: 'Freight Prepaid',
    },
    formulaSummary: 'PO Total = Sum(Qty x Unit Cost) - Discount + Tax + Freight.',
    howToUse: [
      'Specify buyer ship-to address, supplier details, and PO number.',
      'Add ordered items, quantities, and agreed unit prices.',
      'Print or save PDF to send directly to your supplier.',
    ],
    faqs: [
      { question: 'What is a Purchase Order used for?', answer: 'A Purchase Order authorizes a supplier to deliver specified goods or services at agreed quantities and prices.' },
    ],
  },
  {
    slug: 'proforma-invoice',
    name: 'Proforma Invoice Generator',
    description: 'Generate preliminary trade and customs proforma invoices with Incoterms, unit prices, shipping, and printable PDF.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: true,
    docConfig: {
      docTitle: 'PROFORMA INVOICE',
      docPrefix: 'PF-4091',
      partyFromLabel: 'Exporter / Seller',
      partyToLabel: 'Importer / Consignee',
      defaultFromName: 'Global Trade Exports Ltd.',
      defaultToName: 'EuroLink Distribution GmbH',
      showTaxAndDiscount: true,
      showPrices: true,
      isProforma: true,
      extraFieldLabel: 'Incoterms',
      extraFieldDefault: 'FOB / CIF Port',
    },
    formulaSummary: 'Proforma Total = Merchandise Value - Discount + Freight/Insurance + Duties/Tax.',
    howToUse: [
      'Enter exporter, consignee, and Incoterms details.',
      'List goods, quantities, and declared unit prices.',
      'Print / Save PDF for buyer approval or customs pre-clearance.',
    ],
    faqs: [
      { question: 'Is a proforma invoice legally a tax invoice?', answer: 'No. A proforma invoice is a good-faith preliminary bill used for advance quotes, letters of credit, and customs valuation before shipment.' },
    ],
  },
  {
    slug: 'credit-note',
    name: 'Credit Note Generator',
    description: 'Issue clean credit memos for customer refunds, returned goods, or invoice corrections with automatic tax reversal.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: true,
    docConfig: {
      docTitle: 'CREDIT NOTE',
      docPrefix: 'CN-1024',
      partyFromLabel: 'Issued By',
      partyToLabel: 'Credited To (Customer)',
      defaultFromName: 'Acme Studio LLC',
      defaultToName: 'Northstar Holdings',
      showTaxAndDiscount: true,
      showPrices: true,
      isCreditNote: true,
      badgeText: 'CREDIT MEMO',
      extraFieldLabel: 'Original Invoice Ref',
      extraFieldDefault: 'INV-1001',
    },
    formulaSummary: 'Net Credit Amount = Sum of Credited Items - Discount Adjustment + Tax Reversal.',
    howToUse: [
      'Reference the original invoice number and enter returned or adjusted line items.',
      'Confirm tax reversal and total credit balance, then save as PDF.',
    ],
    faqs: [
      { question: 'When should a business issue a credit note?', answer: 'Whenever a finalized invoice needs reduction due to returned items, billing errors, or post-sale discounts.' },
    ],
  },
  {
    slug: 'packing-slip',
    name: 'Packing Slip Generator',
    description: 'Generate crisp warehouse packing lists showing SKUs and shipped quantities without showing prices on the box sheet.',
    category: 'business-docs',
    kind: 'document',
    supportsCurrency: false,
    docConfig: {
      docTitle: 'PACKING SLIP',
      docPrefix: 'PKG-7721',
      partyFromLabel: 'Ship From (Warehouse)',
      partyToLabel: 'Ship To (Recipient)',
      defaultFromName: 'Central Fulfillment Hub\nDock 4, Austin TX',
      defaultToName: 'Marina Bay Storefront\n88 Bayfront Ave',
      showTaxAndDiscount: false,
      showPrices: false,
      isPackingSlip: true,
      extraFieldLabel: 'Carrier / Tracking',
      extraFieldDefault: 'Express Courier',
    },
    formulaSummary: 'Total Packages = Sum of shipped quantities across all line items.',
    howToUse: [
      'Enter warehouse origin, recipient shipping address, and carrier reference.',
      'Add item SKUs/descriptions and quantities packed (no prices shown).',
      'Print directly to include inside your shipment.',
    ],
    faqs: [
      { question: 'Why hide prices on a packing slip?', answer: 'Packing slips verify physical shipment contents for receiving staff and gift recipients without exposing wholesale or order pricing.' },
    ],
  },
  {
    slug: 'amount-in-words',
    name: 'Amount in Words (Cheque Writer)',
    description: 'Convert monetary numbers into exact legal words in English International (Million/Billion) or Indian (Lakh/Crore) cheque wording.',
    category: 'business-docs',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'amount', label: 'Numeric Amount', type: 'number', defaultValue: 12450.75, min: 0, step: 0.01 },
      {
        id: 'system',
        label: 'Numbering Standard',
        type: 'select',
        defaultValue: 'intl',
        options: [
          { value: 'intl', label: 'International (Thousand / Million / Billion)' },
          { value: 'indian', label: 'Indian Subcontinent (Thousand / Lakh / Crore)' },
        ],
      },
    ],
    formulaSummary: 'Splits integer currency units and decimal subunits (cents/paise/pence) into standardized English legal cheque phrasing.',
    howToUse: [
      'Select your currency and enter the numeric amount.',
      'Choose International or Indian (Lakh/Crore) numbering format.',
      'Copy the formatted cheque wording straight onto invoices or cheques.',
    ],
    faqs: [
      { question: 'Does it support Lakhs and Crores?', answer: 'Yes. Switch the Numbering Standard dropdown to Indian Subcontinent to format INR/PKR amounts in Lakhs and Crores.' },
    ],
  },

  // ==========================================================
  // GROUP 2: BUSINESS STRATEGY, MARGINS & MARKETING FINANCE (12 tools)
  // ==========================================================
  {
    slug: 'profit-margin',
    name: 'Profit Margin Calculator',
    description: 'Compute gross profit margin %, equivalent markup %, and net unit profit from cost and revenue—or solve selling price from a target margin.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      {
        id: 'mode',
        label: 'Calculation Mode',
        type: 'select',
        defaultValue: 'costAndPrice',
        options: [
          { value: 'costAndPrice', label: 'Calculate Margin from Cost & Price' },
          { value: 'costAndMargin', label: 'Find Selling Price for Target Margin %' },
        ],
      },
      { id: 'cost', label: 'Unit Cost', type: 'number', defaultValue: 60, min: 0, step: 0.01 },
      { id: 'price', label: 'Selling Price', type: 'number', defaultValue: 100, min: 0, step: 0.01 },
      { id: 'targetMargin', label: 'Target Margin (%)', type: 'number', defaultValue: 40, min: 0, max: 99.9, step: 0.1, suffix: '%' },
    ],
    formulaSummary: 'Gross Margin (%) = ((Revenue - Cost) / Revenue) x 100; Price from Target Margin = Cost / (1 - Margin).',
    howToUse: [
      'Choose whether to calculate margin from Cost & Price or solve price from a Target Margin %.',
      'Enter unit cost and price or desired margin.',
      'Review gross margin %, profit per item, and equivalent markup %.',
    ],
    faqs: [
      { question: 'What is the difference between margin and markup?', answer: 'Profit margin divides profit by selling price, whereas markup divides profit by cost. A 50% markup equals a 33.33% profit margin.' },
    ],
  },
  {
    slug: 'markup-calculator',
    name: 'Markup Calculator',
    description: 'Determine optimal selling price, unit profit, price multiplier, and gross margin % from unit cost and desired markup percentage.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'cost', label: 'Product / Service Cost', type: 'number', defaultValue: 60, min: 0, step: 0.01 },
      { id: 'markup', label: 'Markup Percentage (%)', type: 'number', defaultValue: 50, min: 0, step: 0.5, suffix: '%' },
    ],
    formulaSummary: 'Selling Price = Cost x (1 + Markup %); Gross Margin = Profit / Selling Price.',
    howToUse: [
      'Enter your wholesale or production cost.',
      'Adjust your markup percentage.',
      'See instant retail selling price, profit per unit, and margin %.',
    ],
    faqs: [
      { question: 'How do I convert markup to margin?', answer: 'Margin % = Markup % / (1 + Markup %). For example, a 100% markup produces a 50% gross profit margin.' },
    ],
  },
  {
    slug: 'break-even-calculator',
    name: 'Break-Even Calculator',
    description: 'Find exact break-even sales units, revenue threshold, unit contribution margin, and units required for target profit.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'fixedCosts', label: 'Total Fixed Costs', type: 'number', defaultValue: 15000, min: 0, step: 100 },
      { id: 'variableCost', label: 'Variable Cost per Unit', type: 'number', defaultValue: 25, min: 0, step: 0.5 },
      { id: 'sellingPrice', label: 'Selling Price per Unit', type: 'number', defaultValue: 65, min: 0, step: 0.5 },
      { id: 'targetProfit', label: 'Target Profit (Optional)', type: 'number', defaultValue: 5000, min: 0, step: 100 },
    ],
    formulaSummary: 'Break-Even Units = Fixed Costs / (Selling Price - Variable Cost per Unit).',
    howToUse: [
      'Enter monthly or project fixed overhead costs.',
      'Enter variable unit cost and unit selling price.',
      'Review break-even units, revenue threshold, and target profit volume.',
    ],
    faqs: [
      { question: 'What happens if variable cost exceeds selling price?', answer: 'Each sale loses money, making break-even impossible until price increases or unit cost drops.' },
    ],
  },
  {
    slug: 'revenue-calculator',
    name: 'Revenue Growth Calculator',
    description: 'Project monthly recurring revenue (MRR), annual run-rate (ARR), and cumulative revenue across compounding growth months.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'mrr', label: 'Starting Monthly Revenue', type: 'number', defaultValue: 10000, min: 0, step: 100 },
      { id: 'monthlyGrowth', label: 'Monthly Growth Rate (%)', type: 'number', defaultValue: 8, min: -50, max: 200, step: 0.5, suffix: '%' },
      { id: 'months', label: 'Forecast Horizon (Months)', type: 'number', defaultValue: 12, min: 1, max: 60, step: 1 },
    ],
    formulaSummary: 'Month N Revenue = Starting Revenue x (1 + g)^(N-1); ARR = Month N Revenue x 12.',
    howToUse: [
      'Input current monthly revenue and expected monthly % growth rate.',
      'Choose forecast horizon (1-60 months) to inspect MRR, ARR, and cumulative totals.',
    ],
    faqs: [
      { question: 'What is Annualized Run-Rate (ARR)?', answer: 'ARR multiplies your ending monthly revenue by 12 to express annual scale at that month pace.' },
    ],
  },
  {
    slug: 'commission-calculator',
    name: 'Sales Commission Calculator',
    description: 'Calculate gross and net sales commission, base salary split, effective rate, and total compensation cleanly.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'sales', label: 'Total Sales Volume', type: 'number', defaultValue: 50000, min: 0, step: 500 },
      { id: 'rate', label: 'Commission Rate (%)', type: 'number', defaultValue: 8, min: 0, max: 100, step: 0.25, suffix: '%' },
      { id: 'baseSalary', label: 'Base Salary / Draw', type: 'number', defaultValue: 3000, min: 0, step: 100 },
      { id: 'deductionPct', label: 'Fee / Split Deduction (%)', type: 'number', defaultValue: 0, min: 0, max: 100, step: 0.5, suffix: '%' },
    ],
    formulaSummary: 'Net Commission = Sales x Commission % x (1 - Fee Split %); Total Pay = Base + Net Commission.',
    howToUse: [
      'Enter total sales closed and your commission percentage.',
      'Add base pay and optional broker/platform fee split.',
      'See instant total payout and base-vs-commission ratio.',
    ],
    faqs: [
      { question: 'Does it include base salary plus commission?', answer: 'Yes. Set Base Salary to 0 for commission-only structures or enter your monthly/period salary.' },
    ],
  },
  {
    slug: 'freelance-rate-calculator',
    name: 'Freelance Rate Calculator',
    description: 'Compute minimum hourly, day, weekly, and annual gross billing rates from income goal, overhead, taxes, and PTO weeks.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'targetIncome', label: 'Target Annual Net Take-Home', type: 'number', defaultValue: 90000, min: 0, step: 1000 },
      { id: 'expenses', label: 'Annual Business Expenses', type: 'number', defaultValue: 8000, min: 0, step: 500 },
      { id: 'taxPct', label: 'Estimated Tax Reserve (%)', type: 'number', defaultValue: 25, min: 0, max: 60, step: 1, suffix: '%' },
      { id: 'hoursPerWeek', label: 'Billable Hours / Week', type: 'number', defaultValue: 30, min: 1, max: 80, step: 1 },
      { id: 'weeksOff', label: 'Unpaid / Vacation Weeks', type: 'number', defaultValue: 4, min: 0, max: 50, step: 1 },
    ],
    formulaSummary: 'Hourly Rate = (Target Net / (1 - Tax %) + Expenses) / (Billable Hours/Wk x (52 - Weeks Off)).',
    howToUse: [
      'Enter desired personal take-home income and annual software/insurance overhead.',
      'Adjust realistic billable hours per week and time-off weeks.',
      'Use the calculated hourly and day rates on client quotes.',
    ],
    faqs: [
      { question: 'Why use fewer than 40 billable hours/week?', answer: 'Freelancers spend non-billable time on invoicing, proposals, admin, and sales, so 25-32 billable hours is more realistic.' },
    ],
  },
  {
    slug: 'salary-calculator',
    name: 'Hourly ↔ Annual Salary Converter',
    description: 'Convert seamlessly between hourly, daily, weekly, bi-weekly, semi-monthly, monthly, and annual pay schedules.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'amount', label: 'Pay Amount', type: 'number', defaultValue: 50, min: 0, step: 0.5 },
      {
        id: 'frequency',
        label: 'Input Frequency',
        type: 'select',
        defaultValue: 'hourly',
        options: [
          { value: 'hourly', label: 'Hourly Rate' },
          { value: 'daily', label: 'Daily Rate' },
          { value: 'weekly', label: 'Weekly Pay' },
          { value: 'biweekly', label: 'Bi-Weekly Pay' },
          { value: 'monthly', label: 'Monthly Salary' },
          { value: 'annual', label: 'Annual Salary' },
        ],
      },
      { id: 'hoursPerWeek', label: 'Work Hours / Week', type: 'number', defaultValue: 40, min: 1, max: 100, step: 1 },
      { id: 'weeksPerYear', label: 'Paid Weeks / Year', type: 'number', defaultValue: 52, min: 1, max: 52, step: 1 },
    ],
    formulaSummary: 'Annual = Hourly x Hours/Week x Weeks/Year; Monthly = Annual / 12; Bi-Weekly = Weekly x 2.',
    howToUse: [
      'Enter your pay rate and select its period (hourly, monthly, annual, etc.).',
      'Adjust standard hours per week and paid weeks per year.',
      'View equivalent gross compensation across all frequencies.',
    ],
    faqs: [
      { question: 'How many work hours are in a standard US full-time year?', answer: '40 hours/week x 52 weeks = 2,080 hours per year ($50/hr = $104,000/yr).' },
    ],
  },
  {
    slug: 'roi-calculator',
    name: 'ROI Calculator',
    description: 'Calculate total Return on Investment (ROI %), net profit, growth multiple, and annualized CAGR-adjusted return.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'invested', label: 'Amount Invested', type: 'number', defaultValue: 10000, min: 1, step: 100 },
      { id: 'returned', label: 'Amount Returned / Final Value', type: 'number', defaultValue: 16500, min: 0, step: 100 },
      { id: 'years', label: 'Investment Length (Years)', type: 'number', defaultValue: 3, min: 0.1, max: 80, step: 0.5 },
    ],
    formulaSummary: 'Simple ROI = ((Returned - Invested) / Invested) x 100; Annualized ROI = ((Returned / Invested)^(1/Years) - 1) x 100.',
    howToUse: [
      'Enter initial capital invested and ending value received.',
      'Set holding duration in years to inspect annualized ROI.',
    ],
    faqs: [
      { question: 'Why check Annualized ROI alongside Simple ROI?', answer: 'A 50% total ROI over 1 year is far stronger than 50% over 10 years—annualized ROI standardizes comparisons across timeframes.' },
    ],
  },
  {
    slug: 'conversion-rate',
    name: 'Conversion Rate Calculator',
    description: 'Compute campaign conversion rate (CVR %), cost per acquisition (CPA), revenue per visitor (RPV), and ROAS.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'visitors', label: 'Total Visitors / Leads', type: 'number', defaultValue: 12000, min: 1, step: 100 },
      { id: 'conversions', label: 'Total Conversions / Sales', type: 'number', defaultValue: 360, min: 0, step: 1 },
      { id: 'revenue', label: 'Total Revenue', type: 'number', defaultValue: 18000, min: 0, step: 100 },
      { id: 'spend', label: 'Marketing Spend', type: 'number', defaultValue: 2400, min: 0, step: 100 },
    ],
    formulaSummary: 'CVR (%) = (Conversions / Visitors) x 100; CPA = Spend / Conversions; ROAS = Revenue / Spend.',
    howToUse: [
      'Enter total traffic sessions and completed conversions.',
      'Optionally add revenue and ad spend to compute RPV, CPA, and ROAS.',
    ],
    faqs: [
      { question: 'What is a good conversion rate?', answer: 'Most e-commerce sites average 2%-4%, while targeted SaaS landing pages or B2B funnels range from 3%-10%+.' },
    ],
  },
  {
    slug: 'ctr-calculator',
    name: 'CTR Calculator',
    description: 'Calculate ad and email Click-Through Rate (CTR %) and clicks per 1,000 impressions instantly.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: false,
    inputs: [
      { id: 'impressions', label: 'Total Impressions', type: 'number', defaultValue: 50000, min: 1, step: 500 },
      { id: 'clicks', label: 'Total Clicks', type: 'number', defaultValue: 1250, min: 0, step: 10 },
    ],
    formulaSummary: 'CTR (%) = (Total Clicks / Total Impressions) x 100.',
    howToUse: [
      'Enter total ad or search impressions.',
      'Enter total recorded clicks to get exact CTR %.',
    ],
    faqs: [
      { question: 'Does higher CTR improve ad efficiency?', answer: 'Yes. In search and social ad auctions, stronger CTR generally raises quality scores and reduces CPC.' },
    ],
  },
  {
    slug: 'cpm-calculator',
    name: 'CPM Calculator',
    description: 'Compute Cost Per Mille (CPM — cost per 1,000 ad impressions) and unit impression economics from campaign spend.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'spend', label: 'Total Ad Spend', type: 'number', defaultValue: 1500, min: 0, step: 50 },
      { id: 'impressions', label: 'Total Impressions', type: 'number', defaultValue: 250000, min: 1, step: 1000 },
    ],
    formulaSummary: 'CPM = (Total Ad Spend / Total Impressions) x 1,000.',
    howToUse: [
      'Enter campaign spend and impression volume.',
      'Review CPM rate and per-impression efficiency.',
    ],
    faqs: [
      { question: 'What does CPM stand for?', answer: 'CPM stands for Cost Per Mille (cost per 1,000 advertising impressions).' },
    ],
  },
  {
    slug: 'cpc-calculator',
    name: 'CPC Calculator',
    description: 'Calculate Cost Per Click (CPC), estimated conversions, and implied Cost Per Acquisition (CPA) from campaign budgets.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'spend', label: 'Total Ad Spend', type: 'number', defaultValue: 1200, min: 0, step: 50 },
      { id: 'clicks', label: 'Total Clicks', type: 'number', defaultValue: 600, min: 1, step: 10 },
      { id: 'convRate', label: 'Expected Conversion Rate (%)', type: 'number', defaultValue: 3, min: 0, max: 100, step: 0.25, suffix: '%' },
    ],
    formulaSummary: 'CPC = Total Ad Spend / Clicks; Implied CPA = CPC / Conversion Rate.',
    howToUse: [
      'Enter total campaign spend and clicks delivered.',
      'Set your landing page conversion rate to project CPA.',
    ],
    faqs: [
      { question: 'How are CPC and CPA connected?', answer: 'CPA equals CPC divided by conversion rate. Doubling conversion rate cuts acquisition cost in half.' },
    ],
  },

  // ==========================================================
  // GROUP 3: PERSONAL FINANCE, LOANS & INVESTING CALCULATORS (14 tools)
  // ==========================================================
  {
    slug: 'compound-interest',
    name: 'Compound Interest Calculator',
    description: 'Project long-term investment growth with recurring contributions, compounding frequency options, and a year-by-year schedule.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'principal', label: 'Initial Principal', type: 'number', defaultValue: 10000, min: 0, step: 500 },
      { id: 'contribution', label: 'Recurring Contribution', type: 'number', defaultValue: 500, min: 0, step: 50 },
      {
        id: 'contribFreq',
        label: 'Contribution Frequency',
        type: 'select',
        defaultValue: '12',
        options: [
          { value: '12', label: 'Monthly' },
          { value: '4', label: 'Quarterly' },
          { value: '1', label: 'Annually' },
        ],
      },
      { id: 'rate', label: 'Annual Interest Rate (%)', type: 'number', defaultValue: 8, min: 0, max: 50, step: 0.25, suffix: '%' },
      { id: 'years', label: 'Time Horizon (Years)', type: 'number', defaultValue: 10, min: 1, max: 80, step: 1 },
      {
        id: 'compounding',
        label: 'Compounding Frequency',
        type: 'select',
        defaultValue: '12',
        options: [
          { value: '365', label: 'Daily (365/yr)' },
          { value: '12', label: 'Monthly (12/yr)' },
          { value: '4', label: 'Quarterly (4/yr)' },
          { value: '1', label: 'Annually (1/yr)' },
        ],
      },
    ],
    formulaSummary: 'A = P(1 + r/n)^(nt) + recurring contributions compounded at effective rate per period.',
    howToUse: [
      'Enter starting principal and recurring monthly/quarterly/annual savings.',
      'Select expected annual return and compounding frequency.',
      'Inspect total compound interest vs principal and export the year-by-year schedule.',
    ],
    faqs: [
      { question: 'Does monthly vs annual compounding make a big difference?', answer: 'More frequent compounding slightly raises the effective annual yield (APY)—for example, 8% compounded monthly equals 8.30% effective annual return.' },
    ],
  },
  {
    slug: 'simple-interest',
    name: 'Simple Interest Calculator',
    description: 'Calculate non-compounding simple interest and total maturity value across years, months, or exact days.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'principal', label: 'Principal Amount', type: 'number', defaultValue: 10000, min: 0, step: 500 },
      { id: 'rate', label: 'Annual Interest Rate (%)', type: 'number', defaultValue: 6, min: 0, max: 100, step: 0.25, suffix: '%' },
      { id: 'duration', label: 'Duration', type: 'number', defaultValue: 3, min: 0.1, step: 0.5 },
      {
        id: 'durationUnit',
        label: 'Duration Unit',
        type: 'select',
        defaultValue: 'years',
        options: [
          { value: 'years', label: 'Years' },
          { value: 'months', label: 'Months' },
          { value: 'days', label: 'Days (365-day year)' },
        ],
      },
    ],
    formulaSummary: 'Simple Interest I = P x r x t; Maturity Amount A = P + I.',
    howToUse: [
      'Enter principal, annual interest rate, and time duration.',
      'Choose years, months, or days and view instant interest vs maturity totals.',
    ],
    faqs: [
      { question: 'Where is simple interest commonly used?', answer: 'Short-term commercial notes, auto loans, Treasury bills, and short personal promissory notes.' },
    ],
  },
  {
    slug: 'loan-calculator',
    name: 'Loan Amortization Calculator',
    description: 'Compute monthly loan payment, total interest, early payoff savings from extra monthly payments, and full amortization schedule.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'principal', label: 'Loan Amount', type: 'number', defaultValue: 25000, min: 0, step: 500 },
      { id: 'rate', label: 'Annual Interest Rate (APR %)', type: 'number', defaultValue: 6.5, min: 0, max: 60, step: 0.1, suffix: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 60, min: 1, max: 600, step: 1 },
      {
        id: 'termUnit',
        label: 'Term Unit',
        type: 'select',
        defaultValue: 'months',
        options: [
          { value: 'months', label: 'Months' },
          { value: 'years', label: 'Years' },
        ],
      },
      { id: 'extraPayment', label: 'Extra Monthly Payment', type: 'number', defaultValue: 0, min: 0, step: 25 },
    ],
    formulaSummary: 'M = P [ r(1+r)^n ] / [ (1+r)^n - 1 ], where r = APR / 12 and n = total months.',
    howToUse: [
      'Enter loan principal, APR %, and repayment term.',
      'Optionally add an extra monthly payment to see interest and months saved.',
    ],
    faqs: [
      { question: 'How much do extra payments save?', answer: 'Every extra dollar goes straight toward principal, compounding interest savings across every remaining month.' },
    ],
  },
  {
    slug: 'emi-calculator',
    name: 'EMI Calculator',
    description: 'Calculate Equated Monthly Installment (EMI) for home, auto, or personal loans with principal vs interest chart and schedule.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'principal', label: 'Loan Principal', type: 'number', defaultValue: 500000, min: 0, step: 5000 },
      { id: 'rate', label: 'Interest Rate (% p.a.)', type: 'number', defaultValue: 9, min: 0, max: 50, step: 0.1, suffix: '%' },
      { id: 'term', label: 'Tenure', type: 'number', defaultValue: 5, min: 1, max: 40, step: 1 },
      {
        id: 'termUnit',
        label: 'Tenure Unit',
        type: 'select',
        defaultValue: 'years',
        options: [
          { value: 'years', label: 'Years' },
          { value: 'months', label: 'Months' },
        ],
      },
    ],
    formulaSummary: 'EMI = [P x r x (1+r)^n] / [(1+r)^n - 1], with reducing balance monthly amortization.',
    howToUse: [
      'Enter loan principal, annual interest rate, and tenure.',
      'Switch currency between INR, PKR, USD, GBP, or others as needed.',
    ],
    faqs: [
      { question: 'Why is interest higher in early EMI months?', answer: 'Early payments carry higher interest because interest accrues on the full remaining principal balance.' },
    ],
  },
  {
    slug: 'mortgage-calculator',
    name: 'Mortgage Calculator',
    description: 'Estimate monthly home loan payment including Principal & Interest, Property Tax, Insurance, HOA, and PMI plus annual amortization.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'homePrice', label: 'Home Purchase Price', type: 'number', defaultValue: 400000, min: 0, step: 5000 },
      { id: 'downPaymentPct', label: 'Down Payment (%)', type: 'number', defaultValue: 20, min: 0, max: 99, step: 1, suffix: '%' },
      { id: 'rate', label: 'Mortgage Interest Rate (%)', type: 'number', defaultValue: 6.25, min: 0, max: 30, step: 0.125, suffix: '%' },
      { id: 'years', label: 'Loan Term (Years)', type: 'number', defaultValue: 30, min: 1, max: 50, step: 1 },
      { id: 'propertyTax', label: 'Annual Property Tax', type: 'number', defaultValue: 4800, min: 0, step: 100 },
      { id: 'insurance', label: 'Annual Home Insurance', type: 'number', defaultValue: 1500, min: 0, step: 100 },
      { id: 'hoa', label: 'Monthly HOA Fee', type: 'number', defaultValue: 0, min: 0, step: 25 },
    ],
    formulaSummary: 'Total Monthly = Principal & Interest + Property Tax/12 + Insurance/12 + HOA + PMI (0.5%/yr if Down < 20%).',
    howToUse: [
      'Enter home price, down payment percentage, and mortgage rate.',
      'Adjust annual taxes, insurance, and HOA fees for full PITI clarity.',
    ],
    faqs: [
      { question: 'When does PMI apply?', answer: 'Private Mortgage Insurance typically applies when your down payment is under 20% of the home purchase price.' },
    ],
  },
  {
    slug: 'sip-calculator',
    name: 'SIP Calculator',
    description: 'Calculate Systematic Investment Plan (SIP) future corpus, total invested amount, wealth gained, and annual step-up compounding.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'monthlyInvestment', label: 'Monthly SIP Amount', type: 'number', defaultValue: 500, min: 0, step: 50 },
      { id: 'rate', label: 'Expected Annual Return (%)', type: 'number', defaultValue: 12, min: 0, max: 50, step: 0.5, suffix: '%' },
      { id: 'years', label: 'Investment Duration (Years)', type: 'number', defaultValue: 15, min: 1, max: 60, step: 1 },
      { id: 'stepUp', label: 'Annual Step-Up (%)', type: 'number', defaultValue: 0, min: 0, max: 50, step: 1, suffix: '%' },
    ],
    formulaSummary: 'Future Value = Sum of monthly deposits compounding at (Annual Rate / 12), with optional annual step-up %.',
    howToUse: [
      'Set monthly SIP amount and expected annual return.',
      'Optional: add an Annual Step-Up % to model yearly contribution raises.',
    ],
    faqs: [
      { question: 'How does Step-Up SIP boost wealth?', answer: 'Increasing your SIP by even 5%-10% each year dramatically accelerates long-term compounding without straining initial cash flow.' },
    ],
  },
  {
    slug: 'cagr-calculator',
    name: 'CAGR Calculator',
    description: 'Measure smoothed Compound Annual Growth Rate (CAGR %) and total return multiple between initial and ending values.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'beginValue', label: 'Beginning Value', type: 'number', defaultValue: 10000, min: 0.01, step: 100 },
      { id: 'endValue', label: 'Ending Value', type: 'number', defaultValue: 25000, min: 0, step: 100 },
      { id: 'years', label: 'Number of Years', type: 'number', defaultValue: 5, min: 0.1, max: 100, step: 0.5 },
    ],
    formulaSummary: 'CAGR = ((Ending Value / Beginning Value) ^ (1 / Years)) - 1.',
    howToUse: [
      'Enter starting value, ending value, and holding period in years.',
      'View annualized CAGR %, cumulative return %, and growth multiple.',
    ],
    faqs: [
      { question: 'Why use CAGR instead of average annual return?', answer: 'Arithmetic averages ignore volatility drag; CAGR gives the true geometric rate of return from start to finish.' },
    ],
  },
  {
    slug: 'inflation-calculator',
    name: 'Inflation Calculator',
    description: 'Estimate future inflated prices and purchasing power erosion over time under any annual inflation assumption.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'amount', label: 'Current Amount', type: 'number', defaultValue: 10000, min: 0, step: 100 },
      { id: 'rate', label: 'Annual Inflation Rate (%)', type: 'number', defaultValue: 3.5, min: 0, max: 50, step: 0.1, suffix: '%' },
      { id: 'years', label: 'Years Ahead', type: 'number', defaultValue: 10, min: 1, max: 80, step: 1 },
    ],
    formulaSummary: 'Future Cost = Present Amount x (1 + i)^t; Real Purchasing Power = Present Amount / (1 + i)^t.',
    howToUse: [
      'Enter a dollar/currency amount, inflation assumption %, and years.',
      'See both future equivalent cost and what cash would buy in real terms.',
    ],
    faqs: [
      { question: 'How quickly does 3.5% inflation halve purchasing power?', answer: 'By the Rule of 72, 72 / 3.5 = ~20.6 years cuts purchasing power roughly in half.' },
    ],
  },
  {
    slug: 'rule-of-72',
    name: 'Rule of 72 Calculator',
    description: 'Estimate how many years it takes an investment to double—comparing the quick Rule of 72 shortcut against exact logarithmic compounding.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: false,
    inputs: [
      {
        id: 'mode',
        label: 'Solve Mode',
        type: 'select',
        defaultValue: 'rateToYears',
        options: [
          { value: 'rateToYears', label: 'Given Return Rate % -> Find Years to Double' },
          { value: 'yearsToRate', label: 'Given Years -> Find Required Return Rate %' },
        ],
      },
      { id: 'inputVal', label: 'Rate (%) or Years', type: 'number', defaultValue: 8, min: 0.1, max: 100, step: 0.5 },
    ],
    formulaSummary: 'Rule of 72: Years ~ 72 / Rate %; Exact Doubling Time = ln(2) / ln(1 + r).',
    howToUse: [
      'Pick whether to solve for Years or Required Return Rate.',
      'Compare the Rule of 72 shortcut with exact mathematical doubling time.',
    ],
    faqs: [
      { question: 'When is the Rule of 72 most accurate?', answer: 'It is remarkably close for annual compounding rates between 5% and 12% (at 8%, 72/8 = 9.0 yrs vs 9.01 yrs exact).' },
    ],
  },
  {
    slug: 'discount-calculator',
    name: 'Discount & Sale Price Calculator',
    description: 'Compute final sale price, total savings, stacked double-discount effective percentage, and optional sales tax.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'price', label: 'Original List Price', type: 'number', defaultValue: 120, min: 0, step: 1 },
      { id: 'discount1', label: 'Primary Discount (%)', type: 'number', defaultValue: 25, min: 0, max: 100, step: 1, suffix: '%' },
      { id: 'discount2', label: 'Extra Stacked Discount (%)', type: 'number', defaultValue: 0, min: 0, max: 100, step: 1, suffix: '%' },
      { id: 'taxPct', label: 'Sales Tax / VAT (%)', type: 'number', defaultValue: 0, min: 0, max: 40, step: 0.5, suffix: '%' },
    ],
    formulaSummary: 'Discounted Price = Original x (1 - d1) x (1 - d2); Final Total = Discounted Price x (1 + tax).',
    howToUse: [
      'Enter original retail price and primary % off.',
      'Add optional extra promo % off and sales tax to get the exact register total.',
    ],
    faqs: [
      { question: 'Does 20% off plus an extra 10% off equal 30% off?', answer: 'No—stacked discounts multiply sequentially: 1 - (0.80 x 0.90) = 28% total discount.' },
    ],
  },
  {
    slug: 'unit-price',
    name: 'Unit Price Comparison',
    description: 'Compare two package sizes and prices per 100 units (g, ml, oz, or pieces) to immediately spot the best value.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'priceA', label: 'Option A Price', type: 'number', defaultValue: 4.99, min: 0, step: 0.1 },
      { id: 'qtyA', label: 'Option A Quantity / Weight', type: 'number', defaultValue: 500, min: 0.01, step: 10 },
      { id: 'priceB', label: 'Option B Price', type: 'number', defaultValue: 8.49, min: 0, step: 0.1 },
      { id: 'qtyB', label: 'Option B Quantity / Weight', type: 'number', defaultValue: 1000, min: 0.01, step: 10 },
      {
        id: 'unitLabel',
        label: 'Unit Type',
        type: 'select',
        defaultValue: 'g',
        options: [
          { value: 'g', label: 'Grams (g)' },
          { value: 'ml', label: 'Milliliters (ml)' },
          { value: 'oz', label: 'Ounces (oz)' },
          { value: 'pcs', label: 'Pieces / Count' },
        ],
      },
    ],
    formulaSummary: 'Unit Price per 100 = (Package Price / Quantity) x 100.',
    howToUse: [
      'Enter Option A and Option B package prices and sizes in matching units.',
      'Read which pack saves more money per unit.',
    ],
    faqs: [
      { question: 'Should I use matching units for Option A and B?', answer: 'Yes—enter both quantities in grams, both in ml, or both in pieces for direct comparison.' },
    ],
  },
  {
    slug: 'tip-calculator',
    name: 'Tip & Split Bill Calculator',
    description: 'Calculate gratuity tip amounts, tax, grand total, and equal per-person split for dining or group bills.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'bill', label: 'Bill Subtotal', type: 'number', defaultValue: 85, min: 0, step: 1 },
      { id: 'tipPct', label: 'Tip Percentage (%)', type: 'number', defaultValue: 18, min: 0, max: 100, step: 1, suffix: '%' },
      { id: 'taxPct', label: 'Tax (%) (If not in subtotal)', type: 'number', defaultValue: 0, min: 0, max: 35, step: 0.5, suffix: '%' },
      { id: 'people', label: 'Number of People', type: 'number', defaultValue: 2, min: 1, max: 100, step: 1 },
    ],
    formulaSummary: 'Tip = Subtotal x Tip%; Per-Person Share = (Subtotal + Tax + Tip) / People.',
    howToUse: [
      'Enter restaurant subtotal, tip %, optional sales tax, and number of diners.',
      'See instant tip total and exact per-person payment.',
    ],
    faqs: [
      { question: 'Is tip calculated before or after tax?', answer: 'Standard etiquette computes tip on the pre-tax subtotal. Leave Tax (%) at 0 if entering an all-in check total.' },
    ],
  },
  {
    slug: 'working-days',
    name: 'Business & Working Days Calculator',
    description: 'Count weekdays (business days), calendar days, weekend days, and work weeks between two dates for payroll, SLAs, or invoices.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: false,
    inputs: [
      { id: 'startDate', label: 'Start Date', type: 'date', defaultValue: '2026-10-01' },
      { id: 'endDate', label: 'End Date', type: 'date', defaultValue: '2026-10-31' },
      {
        id: 'inclusive',
        label: 'Include End Date?',
        type: 'select',
        defaultValue: 'yes',
        options: [
          { value: 'yes', label: 'Yes (Inclusive range)' },
          { value: 'no', label: 'No (Exclusive end date)' },
        ],
      },
      { id: 'holidays', label: 'Public Holidays to Subtract', type: 'number', defaultValue: 0, min: 0, max: 100, step: 1 },
    ],
    formulaSummary: 'Net Working Days = Monday-Friday days in date span minus public holidays.',
    howToUse: [
      'Choose start and end dates plus any public holidays falling on weekdays.',
      'Review net working days, weekend count, and equivalent 5-day work weeks.',
    ],
    faqs: [
      { question: 'What is inclusive vs exclusive mode?', answer: 'Inclusive counts both start and end dates (good for project schedules); exclusive counts elapsed days between two dates.' },
    ],
  },
  {
    slug: 'zakat-calculator',
    name: 'Zakat Calculator',
    description: 'Calculate annual 2.5% Zakat obligations accurately on cash, gold, silver, investments, and business assets minus short-term debts.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'cash', label: 'Cash & Bank Balances', type: 'number', defaultValue: 15000, min: 0, step: 500 },
      { id: 'goldValue', label: 'Gold Jewelry / Bullion Value', type: 'number', defaultValue: 6000, min: 0, step: 100 },
      { id: 'silverValue', label: 'Silver Value', type: 'number', defaultValue: 800, min: 0, step: 50 },
      { id: 'investments', label: 'Stocks / Funds / Receivables', type: 'number', defaultValue: 12000, min: 0, step: 500 },
      { id: 'businessAssets', label: 'Business Inventory Value', type: 'number', defaultValue: 5000, min: 0, step: 250 },
      { id: 'liabilities', label: 'Short-Term Debts & Bills Due', type: 'number', defaultValue: 3000, min: 0, step: 100 },
      { id: 'nisab', label: 'Nisab Threshold (Currency)', type: 'number', defaultValue: 750, min: 0, step: 50 },
    ],
    formulaSummary: 'Net Zakatable Wealth = (Cash + Gold + Silver + Investments + Inventory) - Short-Term Liabilities; Zakat Due = 2.5% if >= Nisab.',
    howToUse: [
      'Enter current market values for cash, gold, silver, investments, and inventory.',
      'Deduct immediate debts due and verify current local Nisab threshold.',
      'If net wealth meets Nisab, 2.5% Zakat payable updates automatically.',
    ],
    faqs: [
      { question: 'What is the standard Zakat rate on wealth?', answer: 'Zakat al-Mal is 2.5% (1/40th) of net eligible savings and assets held for one full lunar year (Hawl) above Nisab.' },
    ],
  },

  // ==========================================================
  // GROUP 4: BANK STATEMENT & ACCOUNTING FORMAT CONVERTERS (14 tools)
  // ==========================================================
  {
    slug: 'pdf-bank-statement-to-excel',
    name: 'Bank Statement PDF to Excel',
    description: 'Extract bank statement transactions locally in your browser from PDF or statement text and export clean Excel (.xlsx) or CSV spreadsheets.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'PDF',
      toFormat: 'XLSX',
      acceptExt: '.pdf,.txt,.csv',
      sampleLabel: 'Sample Bank Statement Text',
      sampleContent: SAMPLE_STMT_TEXT,
    },
    formulaSummary: 'Extracts dated transaction rows (Date, Description, Credit/Debit, Balance) inside browser memory and builds an OOXML .xlsx workbook.',
    howToUse: [
      'Drop a PDF bank statement (text-based PDF) or click Load Sample to test immediately.',
      'Review parsed transactions and summary totals.',
      'Click Download .XLSX or Download .CSV with zero file uploads.',
    ],
    faqs: [
      { question: 'Does my bank PDF stay on my device?', answer: 'Yes. PDF parsing runs client-side in JavaScript without sending bank statements to any server.' },
      { question: 'What if my PDF is a scanned image?', answer: 'For scanned image PDFs, run OCR first or copy-paste your online banking statement rows directly into the text input box.' },
    ],
  },
  {
    slug: 'csv-to-qbo',
    name: 'CSV to QBO (QuickBooks)',
    description: 'Convert bank CSV spreadsheets into valid QuickBooks Web Connect (.qbo) files ready for Direct Import.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'CSV',
      toFormat: 'QBO',
      acceptExt: '.csv,.txt',
      sampleLabel: 'Sample Bank CSV',
      sampleContent: SAMPLE_CSV,
    },
    formulaSummary: 'Maps CSV Date/Description/Amount columns into standard OFX/Web Connect <STMTTRN> blocks with Intuit Bank ID.',
    howToUse: [
      'Upload any CSV bank export with Date, Description, and Amount (or Debit/Credit) columns.',
      'Preview parsed balances and download your .qbo file.',
    ],
    faqs: [
      { question: 'Will QuickBooks import this .qbo file?', answer: 'Yes. The generator produces standard OFXHEADER:100 Web Connect .qbo markup with <INTU.BID>3000 and unique FITIDs.' },
    ],
  },
  {
    slug: 'qbo-to-csv',
    name: 'QBO to CSV',
    description: 'Convert QuickBooks Web Connect (.qbo) files into Excel-ready CSV spreadsheets locally in seconds.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'QBO',
      toFormat: 'CSV',
      acceptExt: '.qbo,.ofx,.txt',
      sampleLabel: 'Sample QBO / Web Connect',
      sampleContent: SAMPLE_OFX,
    },
    formulaSummary: 'Parses <STMTTRN> records from QuickBooks .qbo files into RFC-4180 CSV rows.',
    howToUse: [
      'Select or paste your .qbo file.',
      'Inspect inflows, outflows, and net ledger change, then export .csv or .xlsx.',
    ],
    faqs: [
      { question: 'Does it preserve negative debits and positive credits?', answer: 'Yes, signed amounts, dates, reference IDs (FITID), and memos are preserved faithfully.' },
    ],
  },
  {
    slug: 'ofx-to-pdf',
    name: 'OFX to PDF Report',
    description: 'Turn raw Open Financial Exchange (.ofx) bank downloads into clean, printable PDF transaction statements.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'OFX',
      toFormat: 'PDF',
      acceptExt: '.ofx,.qfx,.qbo,.txt',
      sampleLabel: 'Sample OFX Statement',
      sampleContent: SAMPLE_OFX,
    },
    formulaSummary: 'Extracts OFX header metadata and <STMTTRN> ledger entries into a formatted audit statement.',
    howToUse: [
      'Upload or paste your .ofx statement file.',
      'Click Print / Save PDF to archive a human-readable bank report.',
    ],
    faqs: [
      { question: 'Can accountants open OFX files without special software?', answer: 'With this converter, raw OFX XML/SGML becomes a clean tabular report ready for PDF printing or CSV.' },
    ],
  },
  {
    slug: 'ofx-to-qfx',
    name: 'OFX to QFX (Quicken)',
    description: 'Convert standard OFX bank exports into Quicken Web Connect (.qfx) files with Intuit Quicken headers.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'OFX',
      toFormat: 'QFX',
      acceptExt: '.ofx,.txt',
      sampleLabel: 'Sample OFX Statement',
      sampleContent: SAMPLE_OFX,
    },
    formulaSummary: 'Normalizes OFX transactions and appends Quicken <INTU.BID> headers for clean Quicken Web Connect import.',
    howToUse: [
      'Load your .ofx file and verify transactions in the preview grid.',
      'Download the generated .qfx file.',
    ],
    faqs: [
      { question: 'Why convert OFX to QFX?', answer: 'Quicken desktop often rejects generic .ofx files unless they contain Intuit BID tags and a .qfx extension.' },
    ],
  },
  {
    slug: 'qfx-to-csv',
    name: 'QFX to CSV',
    description: 'Extract Quicken Web Connect (.qfx) bank transactions into clean CSV spreadsheets for Excel or Google Sheets.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'QFX',
      toFormat: 'CSV',
      acceptExt: '.qfx,.ofx,.txt',
      sampleLabel: 'Sample QFX Statement',
      sampleContent: SAMPLE_OFX,
    },
    formulaSummary: 'Parses QFX <STMTTRN> transactions and exports ISO dates, payees, types, amounts, and FITIDs.',
    howToUse: [
      'Drop your .qfx file or load the sample.',
      'Click Download .CSV to open directly in any spreadsheet.',
    ],
    faqs: [
      { question: 'Are my QFX financial details uploaded anywhere?', answer: 'Never. Conversion occurs strictly inside browser memory.' },
    ],
  },
  {
    slug: 'qfx-to-excel',
    name: 'QFX to Excel (.xlsx)',
    description: 'Convert Quicken .qfx transaction files directly into native Microsoft Excel (.xlsx) workbooks.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'QFX',
      toFormat: 'XLSX',
      acceptExt: '.qfx,.ofx,.txt',
      sampleLabel: 'Sample QFX Statement',
      sampleContent: SAMPLE_OFX,
    },
    formulaSummary: 'Parses QFX transactions and writes a multi-column OOXML .xlsx spreadsheet.',
    howToUse: [
      'Upload a .qfx bank download.',
      'Preview totals and click Download .XLSX.',
    ],
    faqs: [
      { question: 'Does the downloaded .xlsx file open in Excel and LibreOffice?', answer: 'Yes—it writes standard SpreadsheetML .xlsx XML packaged as a clean ZIP archive.' },
    ],
  },
  {
    slug: 'qfx-to-pdf',
    name: 'QFX to PDF Report',
    description: 'Format Quicken Web Connect (.qfx) files into clean, printable PDF account statements for audits and tax records.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'QFX',
      toFormat: 'PDF',
      acceptExt: '.qfx,.ofx,.txt',
      sampleLabel: 'Sample QFX Statement',
      sampleContent: SAMPLE_OFX,
    },
    formulaSummary: 'Summarizes credits, debits, and transaction rows into an audit-ready PDF view.',
    howToUse: [
      'Select your .qfx file.',
      'Click Print / Save PDF to save your transaction ledger.',
    ],
    faqs: [
      { question: 'Does the PDF show total inflows and outflows?', answer: 'Yes, total credits, debits, net change, and every transaction row appear cleanly.' },
    ],
  },
  {
    slug: 'qfx-to-ofx',
    name: 'QFX to OFX',
    description: 'Convert Quicken proprietary .qfx files into standard Open Financial Exchange (.ofx) compatibility format.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'QFX',
      toFormat: 'OFX',
      acceptExt: '.qfx,.txt',
      sampleLabel: 'Sample QFX Statement',
      sampleContent: SAMPLE_OFX,
    },
    formulaSummary: 'Strips Quicken-specific tags and normalizes into standard OFXHEADER:100 XML/SGML.',
    howToUse: [
      'Upload a .qfx file.',
      'Download the clean .ofx export compatible with Xero, Wave, GnuCash, and other software.',
    ],
    faqs: [
      { question: 'Who needs QFX to OFX conversion?', answer: 'Users migrating from Quicken to Xero, GnuCash, or open-source accounting suites that expect generic .ofx.' },
    ],
  },
  {
    slug: 'iif-to-csv',
    name: 'IIF to CSV (QuickBooks)',
    description: 'Parse QuickBooks Intuit Interchange Format (.iif) tab-delimited files into standard CSV spreadsheets.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'IIF',
      toFormat: 'CSV',
      acceptExt: '.iif,.txt',
      sampleLabel: 'Sample QuickBooks IIF',
      sampleContent: SAMPLE_IIF,
    },
    formulaSummary: 'Extracts !TRNS and TRNS/SPL transaction records from tab-separated QuickBooks .iif ledgers.',
    howToUse: [
      'Upload your .iif accounting file or load the sample.',
      'Download formatted CSV output cleanly.',
    ],
    faqs: [
      { question: 'Why convert IIF files to CSV?', answer: 'Raw .iif files use nested TRNS/SPL/ENDTRNS blocks that are hard to read in Excel until normalized into flat CSV columns.' },
    ],
  },
  {
    slug: 'iif-to-excel',
    name: 'IIF to Excel (.xlsx)',
    description: 'Convert QuickBooks Desktop .iif exports directly into clean Excel (.xlsx) transaction sheets.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'IIF',
      toFormat: 'XLSX',
      acceptExt: '.iif,.txt',
      sampleLabel: 'Sample QuickBooks IIF',
      sampleContent: SAMPLE_IIF,
    },
    formulaSummary: 'Parses QuickBooks .iif headers and writes formatted Excel .xlsx transaction rows.',
    howToUse: [
      'Select your .iif export.',
      'Preview parsed amounts and click Download .XLSX.',
    ],
    faqs: [
      { question: 'Does it work without QuickBooks installed?', answer: 'Yes. Parse and convert .iif files inside any modern browser.' },
    ],
  },
  {
    slug: 'qif-to-csv',
    name: 'QIF to CSV',
    description: 'Convert legacy Quicken Interchange Format (.qif) files into clean CSV spreadsheets.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'QIF',
      toFormat: 'CSV',
      acceptExt: '.qif,.txt',
      sampleLabel: 'Sample Quicken QIF',
      sampleContent: SAMPLE_QIF,
    },
    formulaSummary: 'Decodes QIF record tags (D=Date, T=Amount, P=Payee, M=Memo, N=Check#) into CSV rows.',
    howToUse: [
      'Upload or paste your .qif file.',
      'Export clean CSV rows in one click.',
    ],
    faqs: [
      { question: 'Which QIF date formats are supported?', answer: 'Supports MM/DD/YYYY, MM/DD\'YY, and ISO dates automatically.' },
    ],
  },
  {
    slug: 'qif-to-excel',
    name: 'QIF to Excel (.xlsx)',
    description: 'Transform Quicken .qif bank records directly into structured Excel (.xlsx) workbooks.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'QIF',
      toFormat: 'XLSX',
      acceptExt: '.qif,.txt',
      sampleLabel: 'Sample Quicken QIF',
      sampleContent: SAMPLE_QIF,
    },
    formulaSummary: 'Parses QIF delimited blocks (^ separator) and constructs a clean .xlsx spreadsheet.',
    howToUse: [
      'Load your .qif file.',
      'Download your ready-to-filter .xlsx Excel workbook.',
    ],
    faqs: [
      { question: 'Are check numbers and memos preserved?', answer: 'Yes—N (check/ref) and M (memo) fields map cleanly into spreadsheet columns.' },
    ],
  },
  {
    slug: 'qif-to-pdf',
    name: 'QIF to PDF Report',
    description: 'Convert Quicken .qif bank transaction exports into printable, formatted PDF financial reports.',
    category: 'accounting-converters',
    kind: 'converter',
    converterConfig: {
      fromFormat: 'QIF',
      toFormat: 'PDF',
      acceptExt: '.qif,.txt',
      sampleLabel: 'Sample Quicken QIF',
      sampleContent: SAMPLE_QIF,
    },
    formulaSummary: 'Formats decoded QIF entries with summary inflows/outflows into a clean print/PDF ledger.',
    howToUse: [
      'Drop your .qif file or click Load Sample.',
      'Print / Save as PDF directly in your browser.',
    ],
    faqs: [
      { question: 'Is any registration needed?', answer: 'No signup, no uploads, and unlimited files.' },
    ],
  },

  // ========== ADDITIONAL FINANCIAL CALCULATORS & BROWSER UTILITIES ==========
  {
    slug: 'invoice-extractor',
    name: 'Invoice Data Extractor',
    description: 'Extract invoice numbers, vendor tax IDs, dates, line items, and totals from PDF or pasted invoices into CSV, Excel, or JSON locally.',
    category: 'accounting-converters',
    kind: 'utility',
    formulaSummary: 'Parses PDF text layers via pdf.js and extracts metadata + tabular line items entirely in your browser with zero file uploads.',
    howToUse: [
      'Drop a digital PDF or plain-text invoice into the left upload box, or paste invoice text directly.',
      'Review automatically detected invoice number, vendor details, dates, tax, total, and extracted line items.',
      'Download clean CSV or Excel (.xlsx), or copy structured JSON for accounting import.',
    ],
    faqs: [
      { question: 'How does PDF invoice extraction work without a server?', answer: 'Finsiva loads Mozilla pdf.js client-side inside your browser tab, reads the PDF coordinate text layer locally, and matches standard invoice metadata and line-item patterns.' },
      { question: 'Can I edit or clean up pasted invoice lines before exporting?', answer: 'Yes. You can tweak any text in the left editor panel and the extracted structured preview and CSV/Excel exports update instantly.' },
    ],
  },
  {
    slug: 'credit-card-validator',
    name: 'Credit Card Validator',
    description: 'Validate credit or debit card numbers with Luhn Mod-10 checksum verification, detect issuing networks via BIN prefix, and generate sandbox QA test numbers.',
    category: 'business-finance',
    kind: 'utility',
    formulaSummary: 'Luhn Mod-10 checksum (doubles every second digit from right, subtracts 9 if > 9, checks sum % 10 === 0) plus IIN/BIN prefix routing.',
    howToUse: [
      'Type or paste a card number or click any Sandbox Test Card preset.',
      'Inspect real-time Luhn checksum validity, issuing network (Visa, Mastercard, Amex, Discover, RuPay, JCB), BIN prefix, and CVV length.',
      'Use the synthetic generator buttons to create Luhn-valid sandbox test numbers for QA checkout flows.',
    ],
    faqs: [
      { question: 'What does the Luhn algorithm catch?', answer: 'The Luhn mod-10 formula catches any single-digit entry typo and almost all adjacent two-digit transposition errors before payment submission.' },
      { question: 'Can synthetic test numbers be used for real purchases?', answer: 'No. Synthetic Luhn-valid numbers only pass client format checks for payment gateway sandboxes and have no underlying bank account or authorization.' },
    ],
  },
  {
    slug: 'currency-calculator',
    name: 'Currency Converter Calculator',
    description: 'Convert between 30+ global currencies using live mid-market FX rates, inverse quotes, multi-currency comparisons, and optional bank spread fee adjustment.',
    category: 'personal-finance',
    kind: 'utility',
    formulaSummary: 'Converted Value = Amount × (Target Rate / Base Rate) × (1 − Bank FX Markup %).',
    howToUse: [
      'Enter an amount and choose From and To currencies (use Swap to reverse pair direction).',
      'Optionally add your bank or card foreign exchange markup % to estimate net converted payout.',
      'Compare live conversions simultaneously across 12 major global currencies in the cross-rate table.',
    ],
    faqs: [
      { question: 'What is the difference between mid-market rate and bank exchange rate?', answer: 'The mid-market rate sits halfway between global buy and sell prices. Retail banks often widen this spread by 1%–4%, reducing how much foreign currency you receive.' },
      { question: 'Does it still work offline?', answer: 'Yes. Rates cache locally in your browser and fall back seamlessly to built-in baseline quotes whenever network access is unavailable.' },
    ],
  },
  {
    slug: 'payment-due-date-calculator',
    name: 'Payment Due Date Calculator',
    description: 'Calculate exact invoice due dates for Net 7, 15, 30, 45, 60, 90, EOM terms, early-payment discount windows (e.g., 2/10 Net 30), and weekend business rollovers.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: false,
    inputs: [
      { id: 'invoiceDate', label: 'Invoice Issue Date', type: 'date', defaultValue: '2026-12-01' },
      {
        id: 'terms',
        label: 'Payment Terms',
        type: 'select',
        defaultValue: 'net30',
        options: [
          { value: 'net7', label: 'Net 7 (7 Days)' },
          { value: 'net10', label: 'Net 10 (10 Days)' },
          { value: 'net15', label: 'Net 15 (15 Days)' },
          { value: 'net30', label: 'Net 30 (30 Days)' },
          { value: 'net45', label: 'Net 45 (45 Days)' },
          { value: 'net60', label: 'Net 60 (60 Days)' },
          { value: 'net90', label: 'Net 90 (90 Days)' },
          { value: 'eom', label: 'End of Month (EOM)' },
          { value: 'eom30', label: 'EOM + 30 Days' },
          { value: 'custom', label: 'Custom Net Days' },
        ],
      },
      { id: 'customDays', label: 'Custom Net Days (if selected)', type: 'number', defaultValue: 30, min: 0, max: 365, step: 1 },
      { id: 'earlyDiscountDays', label: 'Early Payment Discount Window (Days)', type: 'number', defaultValue: 10, min: 0, max: 90, step: 1 },
      {
        id: 'weekendRule',
        label: 'Weekend Adjustment Rule',
        type: 'select',
        defaultValue: 'next_monday',
        options: [
          { value: 'next_monday', label: 'Roll Weekend to Next Monday' },
          { value: 'prev_friday', label: 'Move Weekend Back to Friday' },
          { value: 'none', label: 'Keep Exact Calendar Date' },
        ],
      },
    ],
    formulaSummary: 'Due Date = Invoice Date + Net Term Days (or Month End for EOM), optionally rolled to adjacent weekday if landing on Saturday/Sunday.',
    howToUse: [
      'Select the Invoice Issue Date and Payment Terms (Net 30, EOM, or Custom Days).',
      'Set an Early Discount Window (e.g., 10 days for 2/10 Net 30) and choose whether weekend dates roll to Monday or stay on calendar days.',
      'Check the computed due date alongside an instant multi-term reference schedule.',
    ],
    faqs: [
      { question: 'What does EOM + 30 payment terms mean?', answer: 'EOM + 30 means payment is due 30 calendar days after the final day of the month in which the invoice was issued.' },
      { question: 'Should B2B invoices roll weekend due dates to Monday?', answer: 'Yes, most commercial AP departments process ACH and wire settlements on business days, rolling Saturday/Sunday maturities to Monday.' },
    ],
  },
  {
    slug: 'split-bill-calculator',
    name: 'Split Bill Calculator',
    description: 'Divide group dining bills, sales tax, and tips cleanly with equal guest shares or custom primary-payer percentage splits.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'subtotal', label: 'Pre-Tax Bill Subtotal', type: 'number', defaultValue: 180, min: 0, step: 5 },
      { id: 'taxPct', label: 'Sales Tax Rate', type: 'number', defaultValue: 8.5, min: 0, max: 40, step: 0.25, suffix: '%' },
      { id: 'tipPct', label: 'Tip Percentage', type: 'number', defaultValue: 18, min: 0, max: 100, step: 1, suffix: '%' },
      { id: 'people', label: 'Number of Guests', type: 'number', defaultValue: 4, min: 1, max: 50, step: 1 },
      {
        id: 'tipOnTax',
        label: 'Calculate Tip On',
        type: 'select',
        defaultValue: 'pre_tax',
        options: [
          { value: 'pre_tax', label: 'Pre-Tax Subtotal (Standard)' },
          { value: 'post_tax', label: 'Tax-Included Total' },
        ],
      },
      {
        id: 'splitMode',
        label: 'Split Method',
        type: 'select',
        defaultValue: 'equal',
        options: [
          { value: 'equal', label: 'Equal Split Across All Guests' },
          { value: 'weighted', label: 'Weighted Primary Payer % Split' },
        ],
      },
      { id: 'primarySharePct', label: 'Guest 1 Share % (if Weighted)', type: 'number', defaultValue: 40, min: 0, max: 100, step: 5, suffix: '%' },
    ],
    formulaSummary: 'Grand Total = Subtotal + Tax + Tip; Per Person = Grand Total / N (or Primary % vs equal remaining split).',
    howToUse: [
      'Enter pre-tax subtotal, sales tax rate, tip percentage, and guest count.',
      'Choose whether gratuity calculates on the pre-tax bill (standard) or after-tax total.',
      'Optionally toggle Weighted Split if one guest pays a custom percentage.',
    ],
    faqs: [
      { question: 'Does automatic gratuity replace the tip field?', answer: 'If a restaurant already added an 18%–20% service charge to your bill, set Tip Percentage to 0% or adjust downward to avoid double tipping.' },
    ],
  },
  {
    slug: 'paypal-fee-calculator',
    name: 'PayPal Fee Calculator',
    description: 'Compute exact PayPal Checkout, Card, Pay Later, QR, and cross-border fees—or solve gross amount to bill for an exact net payout.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      {
        id: 'mode',
        label: 'Calculation Mode',
        type: 'select',
        defaultValue: 'forward',
        options: [
          { value: 'forward', label: 'Forward: Receive Net from Gross Payment' },
          { value: 'reverse', label: 'Reverse: Charge Buyer to Keep Exact Net' },
        ],
      },
      { id: 'amount', label: 'Payment / Target Amount', type: 'number', defaultValue: 250, min: 0, step: 10 },
      {
        id: 'feeTier',
        label: 'PayPal US Fee Tier',
        type: 'select',
        defaultValue: 'checkout',
        options: [
          { value: 'checkout', label: 'PayPal Checkout / Venmo (3.49% + $0.49)' },
          { value: 'card_std', label: 'Domestic Credit/Debit Card (2.99% + $0.49)' },
          { value: 'card_api', label: 'Advanced Card API (2.89% + $0.29)' },
          { value: 'pay_later', label: 'PayPal Pay Later (4.99% + $0.49)' },
          { value: 'qr_over10', label: 'In-Person QR > $10 (1.90% + $0.10)' },
          { value: 'qr_under10', label: 'In-Person QR <= $10 (2.40% + $0.05)' },
          { value: 'charity', label: 'Confirmed Charity Rate (1.99% + $0.49)' },
        ],
      },
      {
        id: 'internationalPct',
        label: 'Cross-Border / FX Surcharge',
        type: 'select',
        defaultValue: '0',
        options: [
          { value: '0', label: 'Domestic Transaction (+0.00%)' },
          { value: '1.5', label: 'International Commercial (+1.50%)' },
          { value: '4.5', label: 'International + FX Conversion (+4.50%)' },
        ],
      },
    ],
    formulaSummary: 'Forward: Fee = Gross × Rate + Fixed. Reverse: Gross Required = (Target Net + Fixed) / (1 − Rate).',
    howToUse: [
      'Choose Forward (to see what lands after fees) or Reverse (to find how much to charge a client to keep a net sum).',
      'Pick the matching PayPal fee tier and whether international cross-border surcharges apply.',
      'Check the tier table below for instant reference across invoice sizes.',
    ],
    faqs: [
      { question: 'Is Reverse Charge math exact when PayPal calculates fees on the higher total?', answer: 'Yes. Dividing (Net + Fixed) by (1 − Percentage) accounts for PayPal taking its percentage cut on the elevated invoice total too.' },
    ],
  },
  {
    slug: '401k-calculator',
    name: '401(k) Calculator',
    description: 'Project 401(k) retirement savings with employer matching, compounding returns, pre-tax federal savings, and automatic 2025/2026 IRS catch-up caps.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'currentAge', label: 'Current Age', type: 'number', defaultValue: 32, min: 18, max: 75, step: 1 },
      { id: 'retireAge', label: 'Target Retirement Age', type: 'number', defaultValue: 65, min: 25, max: 80, step: 1 },
      { id: 'currentBalance', label: 'Current 401(k) Balance', type: 'number', defaultValue: 45000, min: 0, step: 5000 },
      { id: 'annualSalary', label: 'Annual Gross Salary', type: 'number', defaultValue: 95000, min: 0, step: 2500 },
      { id: 'contribPct', label: 'Your Contribution %', type: 'number', defaultValue: 10, min: 0, max: 100, step: 1, suffix: '%' },
      { id: 'employerMatchPct', label: 'Employer Match % Rate', type: 'number', defaultValue: 100, min: 0, max: 200, step: 10, suffix: '%' },
      { id: 'employerMatchCapPct', label: 'Employer Match Cap (% of Salary)', type: 'number', defaultValue: 4, min: 0, max: 25, step: 0.5, suffix: '%' },
      { id: 'annualReturn', label: 'Expected Annual Return', type: 'number', defaultValue: 7.5, min: 0, max: 20, step: 0.25, suffix: '%' },
      {
        id: 'taxYear',
        label: 'IRS Deferral Limit Schedule',
        type: 'select',
        defaultValue: '2026',
        options: [
          { value: '2026', label: '2026 IRS Limit ($24,500 base + catch-up)' },
          { value: '2025', label: '2025 IRS Limit ($23,500 base + catch-up)' },
        ],
      },
      { id: 'marginalTax', label: 'Marginal Federal Tax Rate', type: 'number', defaultValue: 22, min: 0, max: 50, step: 1, suffix: '%' },
    ],
    formulaSummary: 'Compounds monthly balance + capped employee deferral + employer match up to annual IRS Section 402(g) limits including age 50+ and 60–63 catch-up rules.',
    howToUse: [
      'Enter current age, planned retirement age, current balance, salary, and employee contribution %.',
      'Configure your employer match (e.g., 100% up to 4% of salary, or 50% up to 6%).',
      'Inspect total employer match free money, first-year tax savings, and year-by-year growth to retirement.',
    ],
    faqs: [
      { question: 'How does the calculator handle ages 60 to 63?', answer: 'Under SECURE 2.0 rules, projected years at ages 60, 61, 62, and 63 automatically unlock the higher $11,250 super catch-up limit above the annual elective cap.' },
    ],
  },
  {
    slug: 'sales-tax-calculator',
    name: 'Sales Tax Calculator',
    description: 'Compute total tax-inclusive price or reverse-calculate pre-tax base amount and collected tax from any gross receipt across state and local rates.',
    category: 'business-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      {
        id: 'mode',
        label: 'Calculation Direction',
        type: 'select',
        defaultValue: 'exclusive',
        options: [
          { value: 'exclusive', label: 'Add Sales Tax to Pre-Tax Price' },
          { value: 'inclusive', label: 'Reverse Tax from Tax-Included Total' },
        ],
      },
      { id: 'amount', label: 'Base Price or Total Receipt', type: 'number', defaultValue: 250, min: 0, step: 10 },
      { id: 'taxRate', label: 'State / Standard Tax Rate', type: 'number', defaultValue: 8.25, min: 0, max: 50, step: 0.25, suffix: '%' },
      { id: 'localSurcharge', label: 'City / County Local Add-On', type: 'number', defaultValue: 0, min: 0, max: 20, step: 0.25, suffix: '%' },
    ],
    formulaSummary: 'Exclusive: Total = Net × (1 + t). Reverse Inclusive: Net = Total / (1 + t); Sales Tax = Total − Net.',
    howToUse: [
      'Choose whether you are adding tax to a pre-tax subtotal or backing tax out of a total receipt.',
      'Enter the base tax rate and any municipal or district local add-on rate.',
      'Review unit breakdown and bulk quantity totals below.',
    ],
    faqs: [
      { question: 'Why is dividing by 1.0825 right instead of multiplying total by 8.25%?', answer: 'Tax was originally added as 8.25% of the pre-tax price, not 8.25% of the larger final receipt. Dividing by (1 + rate) recovers the exact original net base.' },
    ],
  },
  {
    slug: 'amortization-calculator',
    name: 'Amortization Calculator',
    description: 'Generate detailed monthly or yearly loan amortization tables with extra monthly and annual lump-sum principal payments, interest saved, and months cut.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'principal', label: 'Loan Amount', type: 'number', defaultValue: 300000, min: 0, step: 5000 },
      { id: 'rate', label: 'Annual Interest Rate (APR)', type: 'number', defaultValue: 6.5, min: 0, max: 35, step: 0.125, suffix: '%' },
      { id: 'years', label: 'Loan Term (Years)', type: 'number', defaultValue: 30, min: 1, max: 40, step: 1 },
      { id: 'extraMonthly', label: 'Extra Monthly Principal', type: 'number', defaultValue: 200, min: 0, step: 50 },
      { id: 'extraAnnual', label: 'Extra Annual Lump Sum', type: 'number', defaultValue: 0, min: 0, step: 500 },
      {
        id: 'scheduleView',
        label: 'Schedule Granularity',
        type: 'select',
        defaultValue: 'yearly',
        options: [
          { value: 'yearly', label: 'Annual Amortization Summary' },
          { value: 'monthly', label: 'Month-by-Month Ledger (1–360)' },
        ],
      },
    ],
    formulaSummary: 'Baseline M = P[r(1+r)^n]/[(1+r)^n − 1]; Extra payments reduce remaining principal every period and recalculate future interest charges.',
    howToUse: [
      'Enter loan amount, APR, and original amortization term in years.',
      'Add optional extra monthly principal or annual lump-sum payments to model accelerated payoff.',
      'Switch between Yearly and Month-by-Month schedule rows and export directly to CSV or Excel.',
    ],
    faqs: [
      { question: 'Does extra principal lower my required monthly bill?', answer: 'No—your contract payment stays the same while extra payments shorten your remaining loan term and eliminate future interest.' },
    ],
  },
  {
    slug: 'retirement-calculator',
    name: 'Retirement Calculator',
    description: 'Plan your retirement savings target with inflation-adjusted purchasing power in today’s dollars and sustainable monthly income withdrawal rates.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'currentAge', label: 'Current Age', type: 'number', defaultValue: 35, min: 18, max: 80, step: 1 },
      { id: 'retireAge', label: 'Retirement Age', type: 'number', defaultValue: 65, min: 25, max: 85, step: 1 },
      { id: 'currentSavings', label: 'Current Retirement Savings', type: 'number', defaultValue: 50000, min: 0, step: 5000 },
      { id: 'monthlyContrib', label: 'Monthly Contribution', type: 'number', defaultValue: 1200, min: 0, step: 100 },
      { id: 'annualReturn', label: 'Expected Annual Return', type: 'number', defaultValue: 7.5, min: 0, max: 20, step: 0.25, suffix: '%' },
      { id: 'inflationRate', label: 'Annual Inflation Assumption', type: 'number', defaultValue: 2.5, min: 0, max: 12, step: 0.25, suffix: '%' },
      { id: 'withdrawalRate', label: 'Annual Safe Withdrawal Rate', type: 'number', defaultValue: 4.0, min: 1, max: 12, step: 0.25, suffix: '%' },
    ],
    formulaSummary: 'Projects nominal monthly compounding and discounts final wealth back by (1 + Inflation)^Years to report real purchasing power.',
    howToUse: [
      'Set your current age, planned retirement age, existing nest egg, and monthly savings.',
      'Adjust return, inflation, and annual withdrawal rate (4% rule default).',
      'Inspect Today’s Purchasing Power and Sustainable Monthly Income alongside the year-by-year table.',
    ],
    faqs: [
      { question: 'Is 4% safe for 30+ year retirements?', answer: 'Historic Trinity Study simulations support ~4% initial withdrawals adjusted for inflation across 30 years for balanced stock/bond portfolios.' },
    ],
  },
  {
    slug: 'payment-calculator',
    name: 'Payment Calculator',
    description: 'Solve required monthly payments for a fixed loan term OR calculate exact payoff time when paying a fixed monthly budget.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      {
        id: 'mode',
        label: 'Solver Mode',
        type: 'select',
        defaultValue: 'solve_payment',
        options: [
          { value: 'solve_payment', label: 'Fixed Term → Find Monthly Payment' },
          { value: 'solve_term', label: 'Fixed Payment → Find Payoff Time' },
        ],
      },
      { id: 'principal', label: 'Loan / Financed Amount', type: 'number', defaultValue: 25000, min: 0, step: 1000 },
      { id: 'rate', label: 'Annual Interest Rate (APR)', type: 'number', defaultValue: 6.9, min: 0, max: 40, step: 0.1, suffix: '%' },
      { id: 'termYears', label: 'Loan Term in Years (Mode 1)', type: 'number', defaultValue: 5, min: 0.5, max: 40, step: 0.5 },
      { id: 'monthlyPayment', label: 'Target Monthly Payment (Mode 2)', type: 'number', defaultValue: 550, min: 1, step: 25 },
    ],
    formulaSummary: 'Fixed Term solves PMT = P·i(1+i)^n / [(1+i)^n − 1]; Fixed Budget solves N = −ln(1 − P·i/PMT) / ln(1+i).',
    howToUse: [
      'Pick whether you want to solve Monthly Payment (from a chosen year term) or Payoff Time (from a fixed monthly budget).',
      'Enter financed principal and APR.',
      'Inspect payoff speed, cumulative interest cost, and year-by-year amortization below.',
    ],
    faqs: [
      { question: 'When should I use Fixed Payment solver mode?', answer: 'Use Fixed Payment mode when you have a fixed monthly installment budget (e.g. $550/mo) and want to see how fast a credit balance or personal loan clears.' },
    ],
  },
  {
    slug: 'investment-calculator',
    name: 'Investment Calculator',
    description: 'Model portfolio growth across starting capital, monthly/quarterly/annual contributions, compound annual returns, and inflation adjustment.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'initial', label: 'Starting Investment', type: 'number', defaultValue: 10000, min: 0, step: 1000 },
      { id: 'contribution', label: 'Recurring Contribution', type: 'number', defaultValue: 500, min: 0, step: 50 },
      {
        id: 'frequency',
        label: 'Contribution Frequency',
        type: 'select',
        defaultValue: '12',
        options: [
          { value: '12', label: 'Monthly (12× / year)' },
          { value: '4', label: 'Quarterly (4× / year)' },
          { value: '1', label: 'Annually (1× / year)' },
        ],
      },
      { id: 'annualReturn', label: 'Expected Annual Return', type: 'number', defaultValue: 8.0, min: 0, max: 30, step: 0.25, suffix: '%' },
      { id: 'inflationRate', label: 'Inflation Rate', type: 'number', defaultValue: 2.5, min: 0, max: 15, step: 0.25, suffix: '%' },
      { id: 'years', label: 'Investment Horizon (Years)', type: 'number', defaultValue: 15, min: 1, max: 50, step: 1 },
    ],
    formulaSummary: 'Compounds Balance_t+1 = Balance_t × (1 + r/f) + C across f periods/year and adjusts final balance by (1 + Inflation)^Years.',
    howToUse: [
      'Enter initial investment capital, recurring contribution amount, and contribution frequency.',
      'Adjust nominal expected return and long-term inflation assumption.',
      'Review nominal portfolio growth alongside Today’s Purchasing Power and exportable year-by-year data.',
    ],
    faqs: [
      { question: 'Why track return multiple alongside dollar profit?', answer: 'Return multiple (Final Value / Total Cash Invested) shows how many times compounding amplified every dollar you contributed out of pocket.' },
    ],
  },
  {
    slug: 'savings-calculator',
    name: 'Savings Calculator',
    description: 'Calculate future savings account balances with daily/monthly/annual compounding—or solve the monthly deposit required for a savings goal.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      {
        id: 'mode',
        label: 'Savings Goal Mode',
        type: 'select',
        defaultValue: 'future_value',
        options: [
          { value: 'future_value', label: 'Project Future Savings from Deposit' },
          { value: 'goal_seek', label: 'Find Monthly Deposit for Target Goal' },
        ],
      },
      { id: 'startBalance', label: 'Starting Deposit', type: 'number', defaultValue: 5000, min: 0, step: 500 },
      { id: 'monthlyDeposit', label: 'Monthly Addition (Mode 1)', type: 'number', defaultValue: 400, min: 0, step: 50 },
      { id: 'targetGoal', label: 'Target Savings Goal (Mode 2)', type: 'number', defaultValue: 50000, min: 0, step: 1000 },
      { id: 'apy', label: 'Annual Interest Rate', type: 'number', defaultValue: 4.5, min: 0, max: 25, step: 0.1, suffix: '%' },
      { id: 'years', label: 'Time Horizon (Years)', type: 'number', defaultValue: 5, min: 1, max: 50, step: 1 },
      {
        id: 'compounding',
        label: 'Compounding Frequency',
        type: 'select',
        defaultValue: '12',
        options: [
          { value: '12', label: 'Monthly Compounding' },
          { value: '365', label: 'Daily Compounding' },
          { value: '4', label: 'Quarterly Compounding' },
          { value: '1', label: 'Annual Compounding' },
        ],
      },
    ],
    formulaSummary: 'Converts periodic compounding rate to exact monthly effective rate r_m = (1 + r/f)^(f/12) − 1; Goal Solver solves required monthly PMT.',
    howToUse: [
      'Choose Future Balance projection or Target Goal solver mode.',
      'Enter starting savings, rate %, timeframe in years, and bank compounding schedule.',
      'Inspect principal vs. earned interest breakdown across every year.',
    ],
    faqs: [
      { question: 'How much difference does daily vs. monthly compounding make?', answer: 'On $10,000 at 5% for 5 years, daily compounding yields ~$12,840 vs. ~$12,834 monthly—a small boost that compounds cleanly over decades.' },
    ],
  },
  {
    slug: 'auto-loan-calculator',
    name: 'Auto Loan Calculator',
    description: 'Estimate monthly car payments including vehicle price, down payment, trade-in credit, dealer fees, state sales tax rules, total interest, and payoff table.',
    category: 'personal-finance',
    kind: 'calculator',
    supportsCurrency: true,
    inputs: [
      { id: 'vehiclePrice', label: 'Vehicle Purchase Price', type: 'number', defaultValue: 35000, min: 0, step: 1000 },
      { id: 'downPayment', label: 'Cash Down Payment', type: 'number', defaultValue: 5000, min: 0, step: 500 },
      { id: 'tradeIn', label: 'Trade-In Vehicle Value', type: 'number', defaultValue: 3000, min: 0, step: 500 },
      { id: 'salesTaxPct', label: 'Sales Tax Rate', type: 'number', defaultValue: 7.0, min: 0, max: 25, step: 0.25, suffix: '%' },
      { id: 'dealerFees', label: 'Title, Doc & Dealer Fees', type: 'number', defaultValue: 650, min: 0, step: 50 },
      { id: 'apr', label: 'Auto Loan APR', type: 'number', defaultValue: 6.2, min: 0, max: 35, step: 0.1, suffix: '%' },
      {
        id: 'months',
        label: 'Loan Term',
        type: 'select',
        defaultValue: '60',
        options: [
          { value: '36', label: '36 Months (3 Years)' },
          { value: '48', label: '48 Months (4 Years)' },
          { value: '60', label: '60 Months (5 Years)' },
          { value: '72', label: '72 Months (6 Years)' },
          { value: '84', label: '84 Months (7 Years)' },
        ],
      },
      {
        id: 'tradeInTaxCredit',
        label: 'State Trade-In Tax Treatment',
        type: 'select',
        defaultValue: 'yes',
        options: [
          { value: 'yes', label: 'Trade-In Reduces Taxable Price (Most States)' },
          { value: 'no', label: 'Tax Full Purchase Price (e.g. CA, VA)' },
        ],
      },
    ],
    formulaSummary: 'Financed Principal = Vehicle Price + Sales Tax + Fees − Down Payment − Trade-In; Payment = P·r(1+r)^n / [(1+r)^n − 1].',
    howToUse: [
      'Enter negotiated vehicle price, cash down, trade-in allowance, and title/doc fees.',
      'Set local sales tax % and pick whether your jurisdiction taxes the net trade-in difference or full price.',
      'Compare 36 to 84 month loan terms to balance monthly cash flow against total interest cost.',
    ],
    faqs: [
      { question: 'What is included in out-the-door car financing cost?', answer: 'Out-the-door financing covers negotiated vehicle price, sales tax, title/doc fees, minus your cash down payment and trade-in credit.' },
    ],
  },
];

export function getBusinessToolBySlug(slug: string): BusinessToolDef | undefined {
  return businessTools.find((t) => t.slug === slug);
}
