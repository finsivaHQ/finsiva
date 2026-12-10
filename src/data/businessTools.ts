export type BusinessToolCategory =
  | 'business-docs'
  | 'business-finance'
  | 'personal-finance'
  | 'accounting-converters';

export type BusinessToolKind = 'calculator' | 'document' | 'converter';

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
];

export function getBusinessToolBySlug(slug: string): BusinessToolDef | undefined {
  return businessTools.find((t) => t.slug === slug);
}
