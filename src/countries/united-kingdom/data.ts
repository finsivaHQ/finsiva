import type { Country, TaxCategory, TaxBracket, TaxDeduction, TaxCredit, OfficialResource, ImportantDate, CountryFAQ, TaxConcept } from "../types";

const taxCategories: TaxCategory[] = [
  {
    slug: "income-tax",
    name: "Income Tax",
    description: "Individual income tax, PAYE tax codes, Scottish vs. England bands, and Self Assessment in the United Kingdom.",
    overview: "UK Income Tax is administered by HM Revenue & Customs (HMRC) across the April 6 to April 5 tax year. In England, Wales, and Northern Ireland, earners receive a £12,570 tax-free Personal Allowance before paying 20% Basic Rate (£12,571–£50,270), 40% Higher Rate (£50,271–£125,140), and 45% Additional Rate (over £125,140), whereas Scotland applies a six-band progressive schedule (19% Starter Rate up to 48% Top Rate). Income above £100,000 triggers a £1 allowance reduction for every £2 earned—creating an effective 60% marginal tax band between £100,000 and £125,140. Salaried employees pay tax automatically via PAYE, while sole traders, company directors, and landlords file annual Self Assessment returns.",
    calculators: [
      { slug: "income-tax-calculator", name: "Income Tax Calculator", description: "Calculate your UK income tax." }
    ],
    guides: [
      { slug: "tax-residency-guide", title: "Tax Residency Guide", description: "Understanding UK tax residency and domicile rules.", url: "/knowledge/tax-residency-explained/" },
      { slug: "uk-income-tax-rates-brackets-guide", title: "UK Income Tax Rates & Brackets Guide", description: "Complete breakdown of UK tax bands, personal allowance, and PAYE tax calculation.", url: "/blogs/uk-income-tax-rates-brackets-salary-take-home-guide/" },
      { slug: "uk-expat-foreign-income-tax-guide", title: "UK Expat & Foreign Income Tax Guide", description: "Tax rules for US expats, foreign income, double tax treaties, and non-residents.", url: "/blogs/uk-expat-tax-guide-foreigners-non-residents-us-expats/" },
      { slug: "uk-capital-gains-rental-property-tax-guide", title: "UK Capital Gains & Rental Property Guide", description: "Tax rules for property sales, buy-to-let mortgage relief, and rental income.", url: "/blogs/uk-capital-gains-tax-rental-property-guide/" },
      { slug: "uk-self-assessment-freelancer-dividend-tax-guide", title: "UK Self Assessment & Freelancer Guide", description: "Tax guide for sole traders, freelancers, company directors, and dividend tax.", url: "/blogs/uk-self-assessment-sole-trader-dividend-corporate-tax-guide/" }
    ],
    faqs: [
      { question: "What is the UK Personal Allowance for 2025/2026?", answer: "The standard UK Personal Allowance is £12,570 (frozen through April 2028), meaning the first £12,570 of taxable income is taxed at 0%. It tapers by £1 for every £2 earned above £100,000 and reaches £0 at £125,140." },
      { question: "Why is income between £100,000 and £125,140 taxed at an effective 60% rate?", answer: "On income between £100,000 and £125,140, you pay 40% Higher Rate Income Tax plus lose £1 of your £12,570 tax-free Personal Allowance for every £2 earned (adding another 20% effective tax). Workplace pension salary sacrifice or SIPP contributions can reduce adjusted net income back below £100,000." },
      { question: "Do Scotland and England have different UK income tax bands?", answer: "Yes. England, Wales, and Northern Ireland use three main bands (20%, 40%, 45%). Scotland sets devolved non-savings income tax rates across six bands (19% Starter, 20% Basic, 21% Intermediate, 42% Higher, 45% Advanced, and 48% Top above £125,140)." },
      { question: "What is the difference between PAYE and UK Self Assessment?", answer: "PAYE (Pay As You Earn) deducts Income Tax and National Insurance automatically from employee payslips using HMRC tax codes (such as 1257L). Self Assessment (SA100) is required for self-employed sole traders earning over £1,000, company directors with untaxed dividends, landlords, and taxpayers with untaxed foreign or investment income." },
      { question: "How are UK dividend income and savings interest taxed above the Personal Allowance?", answer: "Dividends benefit from a £500 tax-free Dividend Allowance before facing 8.75% (Basic), 33.75% (Higher), or 39.35% (Additional) dividend rates. Savings interest also gets a £1,000 Personal Savings Allowance for Basic Rate taxpayers (£500 for Higher Rate taxpayers, £0 for Additional Rate)." }
    ]
  },
  {
    slug: "vat",
    name: "VAT",
    description: "Value Added Tax in the UK.",
    overview: "Standard VAT rate is 20%. Reduced rate of 5% and zero rate apply to certain goods and services.",
    calculators: [
      { slug: "vat-calculator", name: "VAT Calculator", description: "Calculate VAT inclusive or exclusive amounts." }
    ],
    guides: [
      { slug: "vat-guide", title: "VAT Guide", description: "Understanding VAT registration, returns, and compliance.", url: "/countries/united-kingdom/vat/vat-calculator/" }
    ],
    faqs: [
      { question: "What is the VAT rate?", answer: "20% standard rate." }
    ]
  },
  {
    slug: "national-insurance",
    name: "National Insurance",
    description: "National Insurance contributions for state benefits and pension.",
    overview: "NI contributions are based on earnings and determine eligibility for state pension and benefits.",
    calculators: [
      { slug: "ni-calculator", name: "National Insurance Calculator", description: "Calculate your National Insurance contributions." }
    ],
    guides: [
      { slug: "ni-guide", title: "National Insurance Guide", description: "Understanding NI classes and contributions.", url: "/countries/united-kingdom/national-insurance/ni-calculator/" }
    ],
    faqs: [
      { question: "What are National Insurance rates?", answer: "Class 1 NI is 8% on earnings between £242 and £967 per week, then 2% above." }
    ]
  },
  {
    slug: "vehicle-tax",
    name: "Vehicle & EV Tax",
    description: "Vehicle Excise Duty (Road Tax) and EV Benefit-in-Kind (BiK) company car tax in the UK.",
    overview: "UK Vehicle Excise Duty (VED) and Benefit-in-Kind (BiK) company car tax for electric vehicles (EVs), hybrids, and petrol/diesel cars. From 1 April 2025, zero-emission electric vehicles are subject to standard VED (£190/yr) and the Expensive Car Supplement (£410/yr) if list price exceeds £40,000.",
    calculators: [
      { slug: "ev-tax-calculator", name: "EV Tax Calculator", description: "Calculate UK EV Vehicle Excise Duty (VED) road tax, BiK company car tax, and luxury car surcharge." }
    ],
    guides: [
      {
        slug: "ev-tax-guide",
        title: "UK Electric Vehicle Tax Guide",
        description: "Complete guide to UK electric vehicle road tax (VED), BiK rates, £40k luxury car surcharge, and tax relief rules.",
        url: "/blogs/uk-electric-vehicle-tax-guide/",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=80",
        sections: [
          {
            title: "1 April 2025 Road Tax Changes",
            content: "From 1 April 2025, zero-emission electric vehicles pay a £10 first-year VED rate upon registration and £190/year standard VED from Year 2 onwards. Existing EVs registered between 2017 and March 2025 transition to £190/year."
          },
          {
            title: "Expensive Car Supplement (£40k Surcharge)",
            content: "Electric cars with a P11D list price over £40,000 registered on or after 1 April 2025 incur an additional £410/year Expensive Car Supplement for 5 years (Years 2 to 6 of registration), bringing total road tax to £600/year."
          },
          {
            title: "Company Car Tax & BiK Rates 2025–2028",
            content: "Benefit-in-Kind (BiK) rates for electric company cars remain low: 2% in 2024/25, 3% in 2025/26, 4% in 2026/27, and 5% in 2027/28. Employees pay tax on taxable benefit (P11D × BiK%) at their marginal tax rate."
          },
          {
            title: "100% First-Year Capital Allowances for Businesses",
            content: "Limited companies purchasing brand-new zero-emission electric cars can claim 100% First-Year Capital Allowances, deducting full vehicle purchase costs against Corporation Tax in Year 1."
          }
        ],
        steps: [
          { step: 1, title: "Determine P11D List Price", description: "Calculate full manufacturer list price including VAT and options, excluding first-year registration fees." },
          { step: 2, title: "Check Registration Date", description: "Identify if the vehicle was registered pre-April 2025 or post-April 2025 to determine VED rates." },
          { step: 3, title: "Calculate Road Tax (VED)", description: "Apply standard VED rate (£190) plus £410 Expensive Car Supplement if list price > £40,000." },
          { step: 4, title: "Calculate BiK Company Car Tax", description: "Multiply P11D by 3% (2025/26 BiK rate) and apply your personal income tax band (20%, 40%, or 45%)." }
        ],
        tips: [
          "Check P11D list price carefully; discounts do not lower the £40,000 luxury surcharge threshold.",
          "Use salary sacrifice to pay for an electric lease car out of pre-tax gross income and save up to 40% in tax.",
          "Claim workplace charging grants (up to £350 per socket) and home chargepoint installation grants if eligible.",
          "Businesses purchasing new EVs should claim 100% First-Year Capital Allowances to lower Corporation Tax."
        ]
      },
      {
        slug: "electric-car-road-tax-ved-guide",
        title: "Electric Car Road Tax (VED) 2025/2026 Guide",
        description: "Everything you need to know about 1 April 2025 EV VED rates, the £190 standard charge, and £410 luxury surcharge.",
        url: "/blogs/uk-electric-car-road-tax-ved-2025-2026-guide/"
      },
      {
        slug: "ev-company-car-tax-bik-guide",
        title: "EV Company Car Tax & BiK Rates Guide",
        description: "HMRC Benefit-in-Kind (BiK) rates from 2025 to 2028: 2%, 3%, 4%, and 5% tax calculations for corporate electric fleets.",
        url: "/blogs/uk-ev-company-car-tax-bik-rates-guide/"
      },
      {
        slug: "salary-sacrifice-electric-car-guide",
        title: "Salary Sacrifice Electric Car Tax Savings Guide",
        description: "How UK employees and employers save 30% to 50% on EV leasing via gross salary sacrifice, NI relief, and low BiK.",
        url: "/blogs/uk-salary-sacrifice-electric-car-tax-savings-guide/"
      }
    ],
    faqs: [
      { question: "Do electric cars pay road tax (VED) in the UK?", answer: "Starting 1 April 2025, electric vehicles in the UK are subject to standard VED road tax (£190/year) and the expensive car supplement if the list price exceeds £40,000." },
      { question: "What is the Benefit-in-Kind (BiK) rate for electric company cars?", answer: "The BiK tax rate for zero-emission electric cars is 2% for 2024/25, 3% for 2025/26, 4% for 2026/27, and 5% for 2027/28." }
    ]
  }
];

const currentTaxBrackets: TaxBracket[] = [
  { label: "0%", rate: "0%", threshold: "Up to £12,570", notes: "Personal allowance" },
  { label: "20%", rate: "20%", threshold: "£12,571 – £50,270", notes: "Basic rate" },
  { label: "40%", rate: "40%", threshold: "£50,271 – £125,140", notes: "Higher rate" },
  { label: "45%", rate: "45%", threshold: "Above £125,140", notes: "Additional rate" }
];

const majorDeductions: TaxDeduction[] = [
  { name: "Personal Allowance", description: "£12,570 tax-free allowance. Reduced by £1 for every £2 of income above £100,000." },
  { name: "Marriage Allowance", description: "Transfer £1,260 of personal allowance to a spouse or civil partner." },
  { name: "Pension Contributions", description: "Tax relief on pension contributions at the highest rate of tax paid." },
  { name: "Gift Aid", description: "Tax relief on charitable donations through the Gift Aid scheme." },
  { name: "Enterprise Investment Scheme (EIS)", description: "Income tax relief on investments in qualifying companies." },
  { name: "Venture Capital Trust (VCT)", description: "30% income tax relief on investments in VCTs." }
];

const credits: TaxCredit[] = [
  { name: "Child Benefit", description: "Tax-free benefit for families with children, subject to income limits." },
  { name: "Working Tax Credit", description: "Tax credit for low-income workers." },
  { name: "Child Tax Credit", description: "Tax credit for families with children." },
  { name: "Marriage Allowance", description: "£1,260 transferable personal allowance to a spouse or civil partner." }
];

const officialResources: OfficialResource[] = [
  { name: "HM Revenue & Customs (HMRC)", url: "https://www.gov.uk/hmrc", description: "Official UK tax authority — tax filing, payment, and guidance." },
  { name: "GOV.UK Tax", url: "https://www.gov.uk/topic/tax", description: "Comprehensive tax guidance and services on GOV.UK." },
  { name: "Self Assessment", url: "https://www.gov.uk/self-assessment", description: "Online platform for filing Self Assessment tax returns." },
  { name: "HMRC Tax Rates", url: "https://www.gov.uk/income-tax-rates", description: "Current income tax rates, bands, and personal allowance." },
  { name: "VAT Registration", url: "https://www.gov.uk/vat", description: "VAT registration, returns, and compliance." }
];

const importantDates: ImportantDate[] = [
  { date: "2024-04-06", title: "Tax Year Start", description: "UK tax year runs from April 6 to April 5." },
  { date: "2025-04-05", title: "Tax Year End", description: "End of the 2024/25 tax year." },
  { date: "2025-01-31", title: "Self Assessment Filing Deadline", description: "Deadline for filing Self Assessment tax returns online." },
  { date: "2025-04-30", title: "Paper Filing Deadline", description: "Deadline for paper Self Assessment tax returns." },
  { date: "2025-01-31", title: "Tax Payment Deadline", description: "Deadline for paying any tax owed for the 2023/24 tax year." },
  { date: "2025-07-31", title: "Second Payment on Account", description: "Deadline for the second payment on account for 2024/25." }
];

const countryFAQs: CountryFAQ[] = [
  { question: "What is the personal allowance?", answer: "£12,570 for 2024/25 - income below this is tax-free." },
  { question: "What are the UK income tax rates?", answer: "Basic rate 20% (up to £50,270), Higher rate 40% (£50,271 to £125,140), Additional rate 45% (above £125,140)." },
  { question: "What is the VAT rate?", answer: "20% standard rate. Reduced rate of 5% and zero rate apply to certain goods and services." },
  { question: "Who is a tax resident in the UK?", answer: "You are a UK tax resident if you are present in the UK for 183 days or more, or have a home in the UK for 91 days." },
  { question: "What is National Insurance?", answer: "Class 1 NI is 8% on earnings between £242 and £967 per week, then 2% above. It funds state pension and benefits." },
  { question: "When is the tax filing deadline?", answer: "January 31st for online Self Assessment returns." }
];

const taxConcepts: TaxConcept[] = [
  { title: "Tax Year", description: "The UK tax year runs from April 6 to April 5. The 2024/25 tax year covers April 6, 2024 to April 5, 2025." },
  { title: "Personal Allowance", description: "The amount of income you can earn each year before paying income tax. £12,570 for 2024/25, reduced by £1 for every £2 of income above £100,000." },
  { title: "Residency and Domicile", description: "UK tax residents are taxed on worldwide income. Non-residents are taxed only on UK-sourced income. Domicile status affects how foreign income is taxed." },
  { title: "Scotland's Different Rates", description: "Scotland has its own income tax rates and bands, separate from England, Wales, and Northern Ireland." }
];

export const unitedKingdom: Country = {
  slug: "united-kingdom",
  name: "United Kingdom",
  flag: "/logos/united-kingdom.png",
  continent: "Europe",
  officialTaxAuthority: "HM Revenue & Customs (HMRC)",
  taxAuthorityUrl: "https://www.gov.uk/hmrc",
  currency: "GBP",
  capital: "London",
  population: "67 million",
  gdp: "$3.1 trillion",
  officialLanguage: "English",
  overview: "The United Kingdom has a comprehensive tax system administered by HMRC. The tax year runs from April 6 to April 5. The UK taxes residents on worldwide income and non-residents on UK-sourced income. The system includes Income Tax, National Insurance contributions, Value Added Tax (VAT), Capital Gains Tax, Corporation Tax, and Inheritance Tax. Scotland has its own income tax rates and brackets separate from England, Wales, and Northern Ireland.",
  lastUpdated: "2025-06-15",
  taxYear: "April 6 – April 5",
  filingDeadline: "January 31 (online Self Assessment); April 30 (paper filing)",
  paymentDeadline: "Tax payable by January 31; payments on account due January 31 and July 31",
  taxSystemOverview: {
    incomeTax: "Three-band progressive system: Basic rate 20% (up to £50,270), Higher rate 40% (£50,271 to £125,140), Additional rate 45% (above £125,140). Personal allowance of £12,570 reduces taxable income. Scotland has separate rates and bands.",
    capitalGainsTax: "10% for basic rate taxpayers and 20% for higher/additional rate taxpayers on most assets. 18%/28% on residential property. Annual exempt amount of £3,000. No CGT on transfers between spouses.",
    vatGstSalesTax: "Standard VAT rate of 20%. Reduced rate of 5% for certain goods and services. Zero rate for essential items including most food and children's clothing. Some goods and services are VAT-exempt.",
    corporateTax: "25% for companies with profits over £250,000. 19% for small companies with profits up to £50,000. Marginal relief for companies between £50,000 and £250,000.",
    payrollTax: "Class 1 National Insurance: 8% on earnings between £12,570 and £50,270, then 2% above. Employer contributions mirror employee rates. Class 2 (flat weekly) and Class 4 (on profits) for self-employed individuals."
  },
  taxSystemDetails: {
    howTaxationWorks: "The UK uses a Pay As You Earn (PAYE) system for employment income, where employers deduct tax and NI contributions before paying wages. Self-employed individuals make payments on account twice a year. The Self Assessment system requires individuals to file annual tax returns and pay any additional tax owed.",
    whoPaysTax: "UK tax residents are taxed on worldwide income. Non-residents are taxed only on UK-sourced income. Employers deduct PAYE from employee wages. Self-employed individuals pay Class 2 and Class 4 NI contributions.",
    residentVsNonResident: "UK tax residents are taxed on worldwide income. Non-residents are taxed only on UK-sourced income. Residency is determined by the Statutory Residence Test (SRT), which considers days present, home availability, and work in the UK.",
    personalIncomeTax: "The UK uses a three-band progressive income tax system: Basic rate 20%, Higher rate 40%, and Additional rate 45%. The personal allowance of £12,570 reduces taxable income. Scotland has separate rates and bands.",
    businessTaxOverview: "Corporation tax is 25% for companies with profits over £250,000, 19% for small companies with profits up to £50,000, and marginal relief for companies between £50,000 and £250,000. VAT is 20% on most goods and services.",
    importantConcepts: taxConcepts
  },
  currentTaxBrackets,
  standardDeductions: "Personal allowance of £12,570 reduces taxable income. Reduced by £1 for every £2 of income above £100,000.",
  majorDeductions,
  credits,
  importantDates,
  officialResources,
  taxCategories,
  popularCalculators: [
    { slug: "income-tax-calculator", name: "Income Tax Calculator", category: "income-tax" },
    { slug: "ev-tax-calculator", name: "EV Tax Calculator", category: "vehicle-tax" },
    { slug: "vat-calculator", name: "VAT Calculator", category: "vat" },
    { slug: "ni-calculator", name: "National Insurance Calculator", category: "national-insurance" }
  ],
  salaryCalculators: [
    { slug: "income-tax-calculator", name: "Income Tax Calculator", category: "income-tax" },
    { slug: "ni-calculator", name: "National Insurance Calculator", category: "national-insurance" }
  ],
  capitalGainsCalculators: [],
  corporateCalculators: [],
  relatedCountries: ["united-states", "singapore", "new-zealand", "india"],
  latestUpdates: [
    { date: "2024-04-06", title: "2024/25 Tax Year Updates", description: "New tax rates and thresholds for the 2024/25 tax year including updated personal allowance and NI thresholds." },
    { date: "2024-01-01", title: "VAT Threshold Changes", description: "HMRC updated VAT registration threshold and enforcement policies for the new year." },
    { date: "2023-10-06", title: "Autumn Statement Tax Changes", description: "Announcement of new tax measures including National Insurance reductions and property tax updates." }
  ],
  countryFAQs,
  taxSystemSummary: "The United Kingdom operates a comprehensive tax system administered by HMRC with income tax, National Insurance, VAT, and other taxes. The tax year runs from April 6 to April 5. Residents are taxed on worldwide income while non-residents are taxed only on UK-sourced income.",
  employerWithholding: "UK employers operate PAYE (Pay As You Earn) to deduct income tax and National Insurance contributions from employee wages before payment. Employers also report employee earnings to HMRC through Real Time Information (RTI) submissions. Self-employed individuals make payments on account twice a year.",
  whoShouldUse: [
    { type: "Employees", icon: "M20 7h-4V5c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM10 5h4v2h-4V5zm10 14H4V9h16v10z", description: "W-2 equivalent employees in the UK who want to estimate their PAYE income tax and National Insurance contributions." },
    { type: "Freelancers & Contractors", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", description: "Self-employed sole traders and contractors who need to calculate Class 2 and Class 4 National Insurance and file Self Assessment tax returns." },
    { type: "Business Owners", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", description: "Company directors and limited company owners who need to understand corporation tax, dividend tax, and VAT obligations." },
    { type: "Expats", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z", description: "Non-domiciled individuals and expats working in the UK who need to understand UK tax residency rules and remittance basis." },
    { type: "Property Owners", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6", description: "Landlords and property investors with rental income who need to estimate income tax, Capital Gains Tax, and Stamp Duty Land Tax." }
  ],
  howToUseSteps: [
    { step: 1, title: "Enter Income", description: "Input your annual employment income, self-employed profits, rental income, dividends, or other taxable income sources." },
    { step: 2, title: "Choose Tax Year", description: "Select the appropriate tax year (e.g., 2024/25). This determines your personal allowance, tax bands, and NI thresholds." },
    { step: 3, title: "Review Allowances", description: "Check your personal allowance of £12,570 (subject to tapering above £100,000), Marriage Allowance, and other available reliefs." },
    { step: 4, title: "Calculate", description: "Click Calculate to see your income tax, National Insurance contributions, effective tax rate, and take-home pay." },
    { step: 5, title: "Plan Payments", description: "Review your results and plan your Self Assessment payments on account (January 31 and July 31) if you are self-employed." }
  ],
  educationalDisclaimer: "The tax information and calculators on this page are for educational and informational purposes only. They do not constitute professional tax advice. Tax laws are subject to change. Always consult a qualified tax professional for advice specific to your situation.",
  dataSources: ["HM Revenue & Customs (HMRC)", "UK Budget 2024", "HMRC Tax Circulars"],
  calculationMethodology: "Tax calculations follow the Income Tax Act 2007 and HMRC guidelines. Progressive rates are applied to taxable income after personal allowance and deductions. NI contributions are calculated per the Social Security Contributions and Benefits Act."
};
