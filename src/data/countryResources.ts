export interface CountryResourceLink {
  title: string;
  description: string;
  href: string;
}

export interface CountryGlossaryLink {
  term: string;
  description: string;
  href: string;
}

export interface CountryComparisonLink {
  title: string;
  description: string;
  href: string;
  partnerName: string;
}

export interface CountryResourceBundle {
  guides: CountryResourceLink[];
  glossary: CountryGlossaryLink[];
  comparisons: CountryComparisonLink[];
  faqHub: string;
}

export const UNIVERSAL_GLOSSARY_IDS = new Set([
  "agi",
  "capital-gain",
  "credit",
  "deduction",
  "effective-tax-rate",
  "gross-income",
  "gst",
  "marginal-tax-rate",
  "net-income",
  "payroll-tax",
  "residency",
  "tax-bracket",
  "taxable-income",
  "vat",
  "withholding",
]);

export const countryResourcesMap: Record<string, CountryResourceBundle> = {
  "united-states": {
    "guides": [
      {
        "title": "Dave Ramsey Roth IRA vs 401(k) Order: Match Beats Roth",
        "description": "Master Dave Ramsey's 15% rule order of investing (Baby Step 4). Learn why match beats Roth, Roth beats traditional, and how to...",
        "href": "/blogs/dave-ramsey-roth-ira-vs-401k-order/"
      },
      {
        "title": "US Federal Income Tax Brackets 2026: Slabs, Rates & Deductions",
        "description": "Complete 2026 guide to US federal income tax brackets and IRS marginal rates (10% to 37%). Calculate taxable income thresholds for...",
        "href": "/blogs/us-federal-income-tax-brackets-2026-guide/"
      },
      {
        "title": "US FICA Tax Guide: Social Security Wage Base, Medicare & W-2 Rates",
        "description": "Complete guide to US FICA payroll taxes. Understand the 7.65% W-2 tax rate, the Social Security wage base limit, 1.45% Medicare,...",
        "href": "/blogs/us-fica-payroll-tax-social-security-medicare-guide/"
      },
      {
        "title": "US Self-Employment Tax Guide: 15.3% Rate, 1099 & Schedule C Deductions",
        "description": "Comprehensive guide to US self-employment tax for 1099 freelancers, independent contractors, and small business owners. Learn 15.3%...",
        "href": "/blogs/us-self-employment-tax-1099-schedule-c-guide/"
      }
    ],
    "glossary": [],
    "comparisons": [
      {
        "title": "US vs UK Tax Comparison for Expats & Dual Citizens",
        "description": "Compare IRS worldwide citizenship taxation, FEIE & FTC against UK HMRC Statutory Residence Test, National Insurance, and PAYE.",
        "href": "/compare/united-states-vs-united-kingdom/",
        "partnerName": "United Kingdom"
      }
    ],
    "faqHub": "/countries/united-states/faqs/"
  },
  "united-kingdom": {
    "guides": [
      {
        "title": "UK Capital Gains & Rental Income Tax Guide 2025/2026: Property, Buy-to-Let & Shares",
        "description": "Comprehensive UK Capital Gains Tax and rental income guide. Learn about CGT rates (18%/24% property), Section 24 mortgage interest...",
        "href": "/blogs/uk-capital-gains-tax-rental-income-property-guide/"
      },
      {
        "title": "UK Electric Car Road Tax (VED) 2025/2026: Rates & Rules",
        "description": "Complete guide to UK electric car road tax (VED) changes from 1 April 2025: £190 standard rate, £410 luxury surcharge, Tesla road...",
        "href": "/blogs/uk-electric-car-road-tax-ved-2025-2026-guide/"
      },
      {
        "title": "UK Electric Vehicle Tax Guide 2025/26: VED Road Tax, BiK Rates & Rebates",
        "description": "Comprehensive UK electric vehicle tax guide. Learn about VED road tax changes, 2025 rates, BiK company car tax, £40k luxury car...",
        "href": "/blogs/uk-electric-vehicle-tax-guide/"
      },
      {
        "title": "UK EV Company Car Tax: BiK Rates & Rules (2025–2028)",
        "description": "Complete guide to UK electric company car tax. Learn Benefit-in-Kind (BiK) rates (2% to 5%), P11D calculations, Class 1A NI, and...",
        "href": "/blogs/uk-ev-company-car-tax-bik-rates-guide/"
      },
      {
        "title": "UK Expat Tax Guide 2025/2026: Foreigners, Non-Residents & US Expats",
        "description": "Comprehensive UK expat tax guide. Learn about Statutory Residence Test (SRT), filing non-resident tax returns, foreign income tax,...",
        "href": "/blogs/uk-expat-tax-guide-foreigners-non-residents-us-expats/"
      },
      {
        "title": "UK Income Tax Rates 2025/2026 & 2026/2027: Brackets, Personal Allowance & Take-Home Salary Guide",
        "description": "Comprehensive guide to UK income tax rates, Personal Allowance, PAYE tax codes, National Insurance deductions, £100k tax trap, and...",
        "href": "/blogs/uk-income-tax-rates-brackets-salary-take-home-guide/"
      },
      {
        "title": "UK Salary Sacrifice Electric Car: Tax Savings Guide",
        "description": "Learn how UK electric car salary sacrifice saves 30% to 50% on EV leasing via gross pay deductions, Income Tax, and National...",
        "href": "/blogs/uk-salary-sacrifice-electric-car-tax-savings-guide/"
      },
      {
        "title": "Scotland vs England Income Tax Rates 2025/2026: Tax Bands, Take-Home Pay & Regional Differences",
        "description": "Comprehensive comparative analysis of Scottish Income Tax rates and bands versus rest of UK (England, Wales, Northern Ireland)....",
        "href": "/blogs/uk-scotland-vs-england-income-tax-rates-guide/"
      },
      {
        "title": "UK Self Assessment & Sole Trader Tax Guide 2025/2026: Dividends, Business Expenses & Ltd Taxes",
        "description": "Comprehensive Self Assessment tax guide for sole traders, freelancers, Amazon sellers, and limited company directors. Learn about...",
        "href": "/blogs/uk-self-assessment-sole-trader-dividend-corporate-tax-guide/"
      }
    ],
    "glossary": [
      {
        "term": "Benefit-in-Kind (BiK) Electric Company Car Tax",
        "description": "A tax levied by HMRC on employees and directors who receive an employer-provided electric vehicle for personal use. Calculated...",
        "href": "/knowledge/glossary/uk-bik-company-car-tax/"
      },
      {
        "term": "UK Capital Gains Tax Allowance",
        "description": "The UK Capital Gains Tax Allowance (Annual Exempt Amount) is the maximum tax-free profit an individual can realize from...",
        "href": "/knowledge/glossary/uk-capital-gains-allowance/"
      },
      {
        "term": "UK Dividend Allowance",
        "description": "The UK Dividend Allowance is the amount of dividend income an individual can receive each tax year tax-free, regardless of...",
        "href": "/knowledge/glossary/uk-dividend-allowance/"
      },
      {
        "term": "UK Electric Vehicle Road Tax (VED)",
        "description": "Vehicle Excise Duty (VED) road tax levied by DVLA / HMRC on zero-emission electric vehicles in the UK. From 1 April 2025, EVs...",
        "href": "/knowledge/glossary/uk-ev-road-tax/"
      },
      {
        "term": "UK National Insurance (NI)",
        "description": "National Insurance (NI) is a tax paid by UK employees, employers, and self-employed individuals to build entitlement to the UK...",
        "href": "/knowledge/glossary/uk-national-insurance/"
      },
      {
        "term": "UK Non-Domicile (Non-Dom) Status",
        "description": "Non-domiciled status is a tax classification for UK residents whose permanent home ('domicile') is considered to be outside...",
        "href": "/knowledge/glossary/uk-non-domicile-status/"
      },
      {
        "term": "Pay As You Earn (PAYE)",
        "description": "Pay As You Earn (PAYE) is the official HMRC system used by UK employers to automatically deduct Income Tax and Class 1...",
        "href": "/knowledge/glossary/uk-paye/"
      },
      {
        "term": "UK Personal Allowance",
        "description": "The UK Personal Allowance is the tax-free amount of income an individual can earn each tax year before paying UK Income Tax....",
        "href": "/knowledge/glossary/uk-personal-allowance/"
      },
      {
        "term": "Remittance Basis of Taxation",
        "description": "The Remittance Basis was an alternative UK tax arrangement for non-domiciled residents prior to April 2025, allowing them to...",
        "href": "/knowledge/glossary/uk-remittance-basis/"
      },
      {
        "term": "Section 24 Property Tax Relief",
        "description": "Section 24 of the Finance (No. 2) Act 2015 restricts individual UK landlords from deducting finance costs (such as mortgage...",
        "href": "/knowledge/glossary/uk-section-24-property-tax/"
      },
      {
        "term": "UK Self Assessment",
        "description": "Self Assessment is the system HM Revenue & Customs (HMRC) uses to collect Income Tax and National Insurance from individuals...",
        "href": "/knowledge/glossary/uk-self-assessment/"
      },
      {
        "term": "Statutory Residence Test (SRT)",
        "description": "The Statutory Residence Test (SRT) is the legal framework used by HMRC to determine whether an individual is resident in the...",
        "href": "/knowledge/glossary/uk-statutory-residence-test/"
      }
    ],
    "comparisons": [
      {
        "title": "US vs UK Tax Comparison for Expats & Dual Citizens",
        "description": "Compare UK HMRC Statutory Residence Test & PAYE rates against US citizenship taxation, FEIE, Foreign Tax Credits, and FICA.",
        "href": "/compare/united-states-vs-united-kingdom/",
        "partnerName": "United States"
      }
    ],
    "faqHub": "/countries/united-kingdom/faqs/"
  },
  "india": {
    "guides": [
      {
        "title": "80C Deductions Complete Guide: Save Up to ₹1.5 Lakh Tax",
        "description": "Complete guide to Section 80C deductions under the Indian Income Tax Act. Learn about PPF, ELSS, NSC, home loan principal, life...",
        "href": "/blogs/80c-deductions-complete-guide/"
      },
      {
        "title": "Capital Gains Tax Guide 2024: Calculate Tax on Stocks, Property & Mutual Funds",
        "description": "Complete guide to capital gains tax in India. Learn about short-term and long-term capital gains tax rates, indexation benefits,...",
        "href": "/blogs/capital-gains-tax-guide-india/"
      },
      {
        "title": "GST Complete Guide 2024: GST Rates, Calculator, Filing & Compliance for India",
        "description": "Complete GST guide for India. Learn about GST rates (5%, 12%, 18%, 28%), GST calculator, GST filing process, input tax credit, GST...",
        "href": "/blogs/gst-complete-guide-india/"
      },
      {
        "title": "How to Save Income Tax in India 2024-25: Complete Guide",
        "description": "Learn how to save income tax in India for FY 2024-25. Discover tax-saving investments, deductions under Section 80C, 80D, HRA...",
        "href": "/blogs/how-to-save-income-tax-india-2024-25/"
      },
      {
        "title": "HRA Calculation Guide: How to Calculate HRA Exemption for Income Tax 2024-25",
        "description": "Complete HRA calculation guide for salaried individuals. Learn how to calculate HRA exemption under Section 10(13A), HRA exemption...",
        "href": "/blogs/hra-calculation-guide-india/"
      },
      {
        "title": "New vs Old Tax Regime FY 2025-26: Slabs, 75k Deduction & Break-Even",
        "description": "Comprehensive comparison between the New and Old Tax Regime for FY 2025-26 (AY 2026-27). Learn revised Section 115BAC slabs,...",
        "href": "/blogs/india-new-vs-old-tax-regime-fy-2025-26-guide/"
      },
      {
        "title": "NRI Tax in India Guide: 182-Day Rule, NRE vs NRO & DTAA Relief",
        "description": "Complete 2026 guide to NRI taxation in India. Understand the 182-day residency rule, RNOR status, NRE vs NRO bank interest, Section...",
        "href": "/blogs/india-nri-income-tax-182-day-residency-guide/"
      },
      {
        "title": "TDS Rate Chart FY 2025-26: Section 194C, 194J, 194I & Thresholds",
        "description": "Complete TDS rate chart for FY 2025-26 (AY 2026-27). Detailed threshold limits and rules for Section 194C (contractors), 194J...",
        "href": "/blogs/india-tds-rate-chart-194c-194j-194i-guide/"
      },
      {
        "title": "TDS Deduction Guide 2024: How to Calculate TDS on Salary, Contractors & Professionals",
        "description": "Complete TDS deduction guide for India. Learn how to calculate TDS on salary, TDS rates for different payment types, Section 192,...",
        "href": "/blogs/tds-deduction-guide-india/"
      }
    ],
    "glossary": [],
    "comparisons": [
      {
        "title": "India vs Singapore NRI Tax Comparison",
        "description": "Compare Indian New vs Old Tax Regime, STCG/LTCG & NRE exemptions against Singapore 0% capital gains and NRI DTAA rules.",
        "href": "/compare/india-vs-singapore-nri-tax/",
        "partnerName": "Singapore"
      }
    ],
    "faqHub": "/countries/india/faqs/"
  },
  "singapore": {
    "guides": [
      {
        "title": "Hong Kong vs Singapore Tax Comparison: Expats & Corporate Rates",
        "description": "Complete Hong Kong vs Singapore tax comparison for expats and businesses. Compare salaries tax (17% vs 24%), corporate tax (16.5%...",
        "href": "/blogs/hong-kong-vs-singapore-tax-guide/"
      },
      {
        "title": "Singapore Area Representative Scheme: Regional Expat Tax 2026",
        "description": "Complete guide to IRAS Area Representative Scheme for regional expats. Apportion Singapore employment income based on days present...",
        "href": "/blogs/singapore-area-representative-tax-guide/"
      },
      {
        "title": "Singapore Corporate Tax Guide 2026: 17% Rate, Startup Exemptions & ECI",
        "description": "Complete guide to Singapore corporate income tax. Learn the flat 17% corporate tax rate, Startup Tax Exemption (SOTE), Corporate...",
        "href": "/blogs/singapore-corporate-tax-guide-2026/"
      },
      {
        "title": "Singapore Overseas Online Shopping GST & Low Value Goods (LVG) Guide 2026",
        "description": "Complete 2026 guide to Singapore GST on overseas online purchases, Low Value Goods (LVG < S$400), e-commerce platforms (Amazon,...",
        "href": "/blogs/singapore-ecommerce-low-value-goods-gst-guide/"
      },
      {
        "title": "Singapore Capital Gains, Dividends & Foreign Income Tax Guide 2026",
        "description": "Complete guide to Singapore 0% capital gains tax, single-tier dividend tax exemption, foreign-sourced income remitted to Singapore...",
        "href": "/blogs/singapore-foreign-income-dividends-capital-gains-tax/"
      },
      {
        "title": "Singapore GST Rate 2026 Guide: 9% Tax Rate, Rate Hike History & IRAS Rules",
        "description": "Comprehensive 2026 guide to Singapore Goods and Services Tax (GST/VAT). Learn about the 9% rate, historical rate hikes (3% to 9%),...",
        "href": "/blogs/singapore-gst-rate-2026-guide/"
      },
      {
        "title": "IRAS myTax Portal Guide 2026: File & Pay Singapore Income Tax",
        "description": "Complete step-by-step 2026 guide to filing Singapore personal income tax via IRAS myTax Portal. Learn deadlines, e-filing tips,...",
        "href": "/blogs/singapore-how-to-pay-file-income-tax-iras/"
      },
      {
        "title": "Singapore Income Distribution, Wage Stats & Effective Tax Rate Guide",
        "description": "Analysis of Singapore household income statistics, median household earnings, ethnicity income statistics, and effective income tax...",
        "href": "/blogs/singapore-income-demographics-tax-guide/"
      },
      {
        "title": "The Complete Guide to Singapore Tax Rates: Income, Corporate, and GST (2026)",
        "description": "Everything you need to know about Singapore tax rates, from income tax Singapore for individuals and expats, to the Singapore...",
        "href": "/blogs/singapore-income-tax-rates-brackets-2026/"
      },
      {
        "title": "Singapore Property, Vehicle Expenses & Tourist GST Refund (Changi) Guide 2026",
        "description": "Complete 2026 guide to Singapore GST on property (commercial vs residential exemption), claiming motor vehicle expense GST, and...",
        "href": "/blogs/singapore-property-rental-vehicle-tourist-gst-refund-guide/"
      },
      {
        "title": "Singapore Rental Property Income Tax Guide 2026",
        "description": "Complete guide to tax on rental income in Singapore. Learn residential and room rental tax rates, the 15% deemed expense deduction...",
        "href": "/blogs/singapore-rental-property-income-tax-guide/"
      },
      {
        "title": "Singapore S Pass & Work Permit Tax Guide: Rates & Rules 2026",
        "description": "Calculate Singapore income tax for S Pass & Work Permit holders. Learn the 183-day residency rule, 15% non-resident rate, IR21 tax...",
        "href": "/blogs/singapore-s-pass-work-permit-tax-guide/"
      },
      {
        "title": "Singapore Tax Guide for Self-Employed, Freelancers & Sole Proprietors 2026",
        "description": "Complete guide to income tax for self-employed individuals, sole proprietors, food delivery riders, and taxi drivers in Singapore....",
        "href": "/blogs/singapore-self-employed-freelancer-tax-guide/"
      },
      {
        "title": "Singapore SRS Tax Relief: Expat Limits & Tax Savings (2026)",
        "description": "Maximize Singapore tax savings with Supplementary Retirement Scheme (SRS). Learn the S$35,700 foreigner cap, 50% withdrawal...",
        "href": "/blogs/singapore-srs-tax-relief-guide/"
      },
      {
        "title": "Singapore Tax Guide for EP Holders & Expats (2026)",
        "description": "Calculate Singapore income tax for Employment Pass (EP) holders & expats in 2026: 183-day residency, 0%-24% IRAS slabs, 15%...",
        "href": "/blogs/singapore-tax-for-foreigners-expats-guide/"
      },
      {
        "title": "Singapore Tax Reliefs, Deductions & Rebates Guide 2026",
        "description": "Complete guide to reducing personal income tax legally in Singapore. Learn Earned Income Relief, CPF top-ups, SRS deductions,...",
        "href": "/blogs/singapore-tax-reliefs-deductions-rebates-guide/"
      }
    ],
    "glossary": [
      {
        "term": "Singapore Income Tax",
        "description": "Singapore income tax is a territorial tax system administered by the Inland Revenue Authority of Singapore (IRAS). Resident...",
        "href": "/knowledge/glossary/singapore-income-tax/"
      }
    ],
    "comparisons": [
      {
        "title": "Hong Kong vs Singapore Tax Comparison",
        "description": "Compare Singapore 0%–24% tax rates, 9% GST & CPF vs Hong Kong territorial Salaries Tax (15% cap) & MPF.",
        "href": "/compare/hong-kong-vs-singapore/",
        "partnerName": "Hong Kong"
      },
      {
        "title": "India vs Singapore NRI Tax Comparison",
        "description": "Compare NRI taxation, NRE/NRO account rules, 12.5% LTCG vs Singapore 0% capital gains, and Article 25 DTAA relief.",
        "href": "/compare/india-vs-singapore-nri-tax/",
        "partnerName": "India"
      }
    ],
    "faqHub": "/countries/singapore/faqs/"
  },
  "hong-kong": {
    "guides": [
      {
        "title": "Hong Kong Car Tax Guide: First Registration Tax (FRT) & License Fees",
        "description": "Complete guide to Hong Kong car vehicle duties. Learn First Registration Tax (FRT) tier rates, annual motor vehicle licensing fees,...",
        "href": "/blogs/hong-kong-car-tax-guide/"
      },
      {
        "title": "Hong Kong eTAX Guide 2026: How to File & Pay Taxes Online",
        "description": "Complete Hong Kong eTAX guide. Learn how to open an eTAX account, file individual tax returns (BIR60), view assessments, request...",
        "href": "/blogs/hong-kong-etax-guide/"
      },
      {
        "title": "HK First Registration Tax: FRT & EV One-for-One Guide",
        "description": "Complete 2026 guide to Hong Kong First Registration Tax (FRT). Private car tax bands (46% to 132%), electric vehicle One-for-One...",
        "href": "/blogs/hong-kong-first-registration-tax-ev-one-for-one-guide/"
      },
      {
        "title": "HK MPF Tax Deduction Guide: Mandatory vs TVC Limits (2026)",
        "description": "Maximize Hong Kong salaries tax deductions with MPF. Learn the HK$18,000 mandatory cap, HK$60,000 Tax-Deductible Voluntary...",
        "href": "/blogs/hong-kong-mpf-tax-deduction-mandatory-voluntary/"
      },
      {
        "title": "Hong Kong MPF and Tax: How MPF Contributions Affect Your Tax",
        "description": "Hong Kong MPF and tax guide. Learn how Mandatory Provident Fund contributions reduce your assessable income and use our Hong Kong...",
        "href": "/blogs/hong-kong-mpf-tax-guide/"
      },
      {
        "title": "Hong Kong Profits Tax Guide 2024/25: Two-Tiered Rates for Businesses",
        "description": "Complete Hong Kong profits tax guide for 2024/25. Learn two-tiered rates, territorial system, assessable profits, and use our Hong...",
        "href": "/blogs/hong-kong-profits-tax-guide/"
      },
      {
        "title": "HK Progressive vs Standard Tax: When Does 15% Cap Apply?",
        "description": "Compare Hong Kong progressive (2%-17%) vs 15% standard salaries tax. Learn the HK$2,022,000 break-even threshold and how the IRD...",
        "href": "/blogs/hong-kong-progressive-vs-standard-tax-rates/"
      },
      {
        "title": "HK Property Stamp Duty: Scale 2 AVD Rates & Rules (2026)",
        "description": "Complete 2026 guide to Hong Kong property stamp duty. Understand Scale 2 AVD rates, abolition of BSD & SSD cooling measures, and...",
        "href": "/blogs/hong-kong-property-stamp-duty-scale-2-avd-guide/"
      },
      {
        "title": "Hong Kong Property Tax Guide 2026: Rates, Deductions & Calculation",
        "description": "Hong Kong property tax guide for property owners and landlords. Understand 15% standard rate on Net Assessable Value, 20% statutory...",
        "href": "/blogs/hong-kong-property-tax-guide/"
      },
      {
        "title": "Hong Kong Provisional Tax Guide: How to Calculate and Pay",
        "description": "Hong Kong provisional tax guide for salaries tax and profits tax. Learn how provisional tax is calculated, when to pay, and how to...",
        "href": "/blogs/hong-kong-provisional-tax-guide/"
      },
      {
        "title": "HK Rental Reimbursement Scheme: Cut Salaries Tax by 30%",
        "description": "Complete guide to Hong Kong Rental Reimbursement Scheme (RRS) under Section 9(1A). Learn how housing allowances reduce taxable...",
        "href": "/blogs/hong-kong-rental-reimbursement-scheme-guide/"
      },
      {
        "title": "Hong Kong Salaries Tax Guide 2026/27: Calculation, Rates, Allowances & Calculator",
        "description": "Comprehensive Hong Kong salaries tax guide for assessment year 2026/27. Calculate your HK tax liability, progressive rates...",
        "href": "/blogs/hong-kong-salaries-tax-guide/"
      },
      {
        "title": "Hong Kong Stamp Duty Guide 2026: Property & Tenancy Stamp Duty Rates",
        "description": "Hong Kong stamp duty guide for property buyers, landlords & investors. Learn Scale 2 AVD rates, BSD, SSD rules, first-time buyer...",
        "href": "/blogs/hong-kong-stamp-duty-guide/"
      },
      {
        "title": "Hong Kong Tax Allowances & Deductions Guide 2026/27: Maximize Your Tax Savings",
        "description": "Complete guide to Hong Kong tax allowances, personal tax reliefs, and allowable deductions for 2026/27. Learn how to claim basic...",
        "href": "/blogs/hong-kong-tax-allowances-deductions/"
      },
      {
        "title": "Hong Kong Tax Deadline Calendar 2025: Filing Dates and Provisional Tax",
        "description": "Hong Kong tax deadline calendar for 2025. Learn key tax filing dates, provisional tax deadlines, and how to avoid penalties with...",
        "href": "/blogs/hong-kong-tax-deadline-calendar/"
      },
      {
        "title": "The Ultimate Guide to Hong Kong Tax Residency for Foreigners (2026)",
        "description": "A comprehensive, 1,500+ word E-E-A-T guide to navigating Hong Kong tax residency, the 180-day rule, the 60-day exemption, HKID...",
        "href": "/blogs/hong-kong-tax-residency/"
      },
      {
        "title": "HK Rental Stamp Duty: Tenancy Agreement Rates & Rules",
        "description": "Complete 2026 guide to Hong Kong tenancy agreement stamp duty. Understand rental lease rates (0.25% to 1%), e-Stamping on eTAX, and...",
        "href": "/blogs/hong-kong-tenancy-agreement-rental-stamp-duty-guide/"
      },
      {
        "title": "Hong Kong vs Singapore Tax Comparison: Expats & Corporate Rates",
        "description": "Complete Hong Kong vs Singapore tax comparison for expats and businesses. Compare salaries tax (17% vs 24%), corporate tax (16.5%...",
        "href": "/blogs/hong-kong-vs-singapore-tax-guide/"
      }
    ],
    "glossary": [
      {
        "term": "Hong Kong Income Tax",
        "description": "Hong Kong income tax refers to the territorial tax system where only income sourced in Hong Kong is taxable. Main tax types...",
        "href": "/knowledge/glossary/hong-kong-income-tax/"
      }
    ],
    "comparisons": [
      {
        "title": "Hong Kong vs Singapore Tax Comparison",
        "description": "Side-by-side comparison of HK 15%/17% Salaries Tax & MPF vs Singapore 24% Income Tax, 9% GST, and CPF rules.",
        "href": "/compare/hong-kong-vs-singapore/",
        "partnerName": "Singapore"
      }
    ],
    "faqHub": "/countries/hong-kong/faqs/"
  },
  "malaysia": {
    "guides": [
      {
        "title": "Malaysia Corporate Income Tax & SME Tax Rate Guide 2026: 17% vs 24% Rates",
        "description": "Comprehensive 2026 guide to Malaysia corporate income tax. Learn flat 24% CIT, SME 17% preferential rate up to RM 600k, LHDN Form...",
        "href": "/blogs/malaysia-company-corporate-sme-tax-rate-2026-guide/"
      },
      {
        "title": "Malaysia Income Tax for Foreigners & Expats 2026: 30% Non-Resident Rate & 182-Day Rule",
        "description": "Complete 2026 guide to Malaysia income tax for foreigners, expats, and non-residents. Learn the 182-day physical presence rule, 30%...",
        "href": "/blogs/malaysia-expats-foreigners-non-resident-tax-guide-2026/"
      },
      {
        "title": "Malaysia Foreign Dividend Tax: How to Qualify for Exemption",
        "description": "Complete 2026 guide to Malaysia Foreign Source Income (FSI) tax on dividends. Learn Section 127(3A) economic substance rules and...",
        "href": "/blogs/malaysia-foreign-dividend-income-tax-exemption-guide/"
      },
      {
        "title": "Malaysia Foreign Source Income (FSI) Tax Guide 2026: Remittance & Overseas Dividends",
        "description": "Comprehensive 2026 guide to Malaysia Foreign-Sourced Income (FSI) taxation. Learn about LHDN remittance rules, 3% gross tax rate,...",
        "href": "/blogs/malaysia-foreign-source-income-tax-fsi-2026-guide/"
      },
      {
        "title": "Malaysia Freelancer, Rental Property, Airbnb & Investment Income Tax Guide 2026",
        "description": "Comprehensive 2026 guide to Malaysian tax rules for freelancers, self-employed gig workers (Grab), Airbnb hosts, rental property...",
        "href": "/blogs/malaysia-freelancer-rental-airbnb-dividend-tax-guide/"
      },
      {
        "title": "Malaysia LHDN MyTax e-Filing Guide 2026: Form BE/B, Deadlines & Tax Reliefs",
        "description": "Complete 2026 guide to LHDNM MyTax e-Filing (hasil.gov.my). Learn Form BE and Form B filing deadlines, 20+ claimable tax reliefs,...",
        "href": "/blogs/malaysia-mytax-lhdn-efiling-tax-reliefs-2026-guide/"
      },
      {
        "title": "Malaysia PCB Tax Calculation: Monthly Potongan Cukai Guide",
        "description": "Learn how Malaysia monthly PCB (Potongan Cukai Berjadual) is calculated. Discover Form TP1 mid-year tax reliefs and avoid...",
        "href": "/blogs/malaysia-pcb-tax-deduction-monthly-calculation-guide/"
      },
      {
        "title": "Malaysia Personal Income Tax Guide 2026: Tax Rates, Brackets, PCB & Net Salary",
        "description": "Comprehensive 2026 guide to Malaysia individual income tax. Learn progressive resident tax rates (0% to 30%), chargeable income...",
        "href": "/blogs/malaysia-personal-income-tax-rates-brackets-2026-guide/"
      },
      {
        "title": "Malaysia Property Stamp Duty Guide 2026: MOT Tiers, Loan Agreements & First Home Relief",
        "description": "Comprehensive 2026 guide to Malaysia property stamp duty under the Stamp Act 1949. Learn Memorandum of Transfer (MOT) tiered rates...",
        "href": "/blogs/malaysia-property-stamp-duty-mot-loan-agreement-guide/"
      },
      {
        "title": "Malaysia Property Assessment Tax (Cukai Pintu), Quit Rent & Digital Services Tax Guide 2026",
        "description": "Comprehensive 2026 guide to Malaysia property taxes: Assessment Tax (Cukai Pintu), Quit Rent (Cukai Tanah / Cukai Petak), foreign...",
        "href": "/blogs/malaysia-property-tax-cukai-pintu-quit-rent-digital-services-guide/"
      },
      {
        "title": "Malaysia Real Property Gains Tax (RPGT) Guide 2026: Rates, Calculation & Foreigner Rules",
        "description": "Comprehensive 2026 guide to Malaysia Real Property Gains Tax (RPGT) under the RPGT Act 1976. Learn RPGT rates for individuals (0%...",
        "href": "/blogs/malaysia-rpgt-real-property-gains-tax-2026-guide/"
      },
      {
        "title": "Malaysia 8% Service Tax (SST) Guide: Taxable Services 2026",
        "description": "Complete 2026 guide to Malaysia's 8% Service Tax expansion. Learn newly taxed services (logistics, maintenance), the RM 500k...",
        "href": "/blogs/malaysia-sst-service-tax-expansion-rate-guide/"
      }
    ],
    "glossary": [],
    "comparisons": [
      {
        "title": "Malaysia vs Indonesia Tax Comparison",
        "description": "Compare Malaysia progressive rates (0%–30%), FSI exemptions & SST vs Indonesia PPh 21, E33G Bali nomad rules, and VAT.",
        "href": "/compare/malaysia-vs-indonesia/",
        "partnerName": "Indonesia"
      }
    ],
    "faqHub": "/countries/malaysia/faqs/"
  },
  "indonesia": {
    "guides": [
      {
        "title": "Indonesia 183-Day Tax Residency: Worldwide Income Rules",
        "description": "Understand the Indonesian 183-day tax residency rule, worldwide income reporting on SPT Form 1770, foreign tax credits, and...",
        "href": "/blogs/indonesia-183-day-tax-residency-worldwide-income-guide/"
      },
      {
        "title": "Indonesia Capital Gains, Dividend & Inheritance Tax Guide 2026",
        "description": "Complete 2026 guide to capital gains tax in Indonesia, 10% final dividend tax exemptions, zero inheritance tax rules, and real...",
        "href": "/blogs/indonesia-capital-gains-dividends-inheritance-tax-guide/"
      },
      {
        "title": "Indonesia Corporate Income Tax Guide 2026: 22% Rate & SME Discounts",
        "description": "Complete guide to Indonesia corporate income tax (PPh Badan). Learn the 22% corporate tax rate, Article 31E 50% SME tax discount,...",
        "href": "/blogs/indonesia-corporate-tax-guide-2026/"
      },
      {
        "title": "Indonesia Digital Nomad Tax: E33G Visa & Remote Worker Guide",
        "description": "Complete 2026 tax guide for Bali digital nomads and E33G Remote Worker Visa holders. 183-day rule, foreign client tax exemption,...",
        "href": "/blogs/indonesia-digital-nomad-visa-tax-e33g-guide/"
      },
      {
        "title": "Indonesia Income Tax Rates & Brackets 2026: PPh 21 & PTKP Guide",
        "description": "Complete guide to Indonesia personal income tax rates for 2026. Learn progressive tax brackets (5%-35%), PTKP non-taxable...",
        "href": "/blogs/indonesia-income-tax-rates-brackets-2026/"
      },
      {
        "title": "Indonesia KITAS Tax: NPWP, PPh 21 & Expat Rules",
        "description": "Comprehensive 2026 tax guide for Indonesian KITAS holders: Working (E23) vs Investor (E28A), NPWP registration, TER monthly...",
        "href": "/blogs/indonesia-kitas-tax-obligations-npwp-pph21-guide/"
      },
      {
        "title": "Indonesia & Bali Income Tax Guide for Expats & Foreigners 2026",
        "description": "Essential guide to income tax in Indonesia and Bali for expats, foreigners, KITAS/KITAP holders, and digital nomads. Covers 183-day...",
        "href": "/blogs/indonesia-tax-for-expats-foreigners-bali-guide/"
      }
    ],
    "glossary": [
      {
        "term": "Indonesia Income Tax",
        "description": "Indonesia income tax (Pajak Penghasilan - PPh) is administered by the Direktorat Jenderal Pajak (DJP). Individual tax...",
        "href": "/knowledge/glossary/indonesia-income-tax/"
      }
    ],
    "comparisons": [
      {
        "title": "Malaysia vs Indonesia Tax Comparison",
        "description": "Compare Indonesia PPh 21 (5%–35%), 183-day residency & 4-year foreign exemption vs Malaysia DE Rantau & FSI exemptions.",
        "href": "/compare/malaysia-vs-indonesia/",
        "partnerName": "Malaysia"
      }
    ],
    "faqHub": "/countries/indonesia/faqs/"
  },
  "pakistan": {
    "guides": [
      {
        "title": "Pakistan Tax Residency Guide (183-Day Rule & Filing)",
        "description": "Understand FBR 183-day residency status, resident vs non-resident tax rates, and IRIS return filing rules in Pakistan.",
        "href": "/knowledge/pakistan-tax-residency/"
      },
      {
        "title": "FBR Section 154A Tax: IT Export Remittance & PRC Guide (2026)",
        "description": "Understand Section 154A FBR tax on IT export remittances in Pakistan. Learn SBP purpose codes, e-PRC certificates, 1% final tax,...",
        "href": "/blogs/fbr-section-154a-it-export-tax-remittance-guide/"
      },
      {
        "title": "Pakistan Corporate & Business Tax Guide 2026: Company Rates & Slabs",
        "description": "Complete guide to corporate tax in Pakistan. Learn company tax rates (29%), SME tax rate (22%), AOP partnership slabs, sole...",
        "href": "/blogs/pakistan-corporate-tax-guide/"
      },
      {
        "title": "Pakistan Income Tax Slabs 2026-2027: FBR Salary Tax Rates & Calculator",
        "description": "Complete guide to FBR Pakistan income tax slabs for 2026-2027. Compare salaried and non-salaried tax slabs, calculate your...",
        "href": "/blogs/pakistan-fbr-tax-slabs/"
      },
      {
        "title": "Pakistan Freelancer Tax Guide 2026: 0.25% FBR IT Export Rate & PSEB",
        "description": "Complete guide to tax for freelancers and IT exporters in Pakistan. Learn Section 154A 0.25% withholding tax, PSEB registration,...",
        "href": "/blogs/pakistan-freelancer-tax-guide/"
      },
      {
        "title": "Pakistan Property Tax Guide 2026: 5 Marla House Tax, FBR Rates & CGT",
        "description": "Complete guide to property tax in Pakistan. Learn provincial property tax (UIPT) for 5 marla & 1 kanal houses in Lahore, Karachi &...",
        "href": "/blogs/pakistan-property-tax-guide/"
      },
      {
        "title": "Pakistan PTA Mobile Tax List 2026: iPhone & Samsung Tax Rates",
        "description": "Complete guide to Pakistan PTA mobile phone tax rates and FBR customs duty. Check PTA approval tax on iPhone 12 Pro Max, iPhone 12...",
        "href": "/blogs/pakistan-pta-mobile-tax-guide/"
      },
      {
        "title": "Pakistan Sales Tax & GST Guide (2026): 18% FBR Rate & Exemptions",
        "description": "Guide to sales tax in Pakistan under the Sales Tax Act 1990. Learn federal GST, provincial services tax, Sixth Schedule exempt...",
        "href": "/blogs/pakistan-sales-tax-guide/"
      },
      {
        "title": "Pakistan FBR Tax Filing Guide 2026: IRIS Portal, Deadlines & ATL",
        "description": "Complete step-by-step guide to online tax filing in Pakistan via FBR IRIS portal. Learn NTN registration, income tax filing...",
        "href": "/blogs/pakistan-tax-filing-guide/"
      },
      {
        "title": "Pakistan Vehicle Token Tax Guide 2026: Punjab, Sindh & Islamabad CC Rates",
        "description": "Comprehensive 2026 Pakistan vehicle token tax guide. Calculate annual motor vehicle tax across Punjab, Sindh, KPK, Islamabad,...",
        "href": "/blogs/pakistan-vehicle-tax-guide/"
      },
      {
        "title": "PSEB Registration Guide: How to Get 0.25% Freelance Tax (2026)",
        "description": "Step-by-step 2026 PSEB registration guide for Pakistani freelancers and IT exporters. Learn required documents, fees, bank PRC...",
        "href": "/blogs/pseb-registration-tax-exemption-guide/"
      },
      {
        "title": "Sole Proprietor vs SMC Pvt Ltd in Pakistan: Tech Tax Guide",
        "description": "Compare sole proprietorship vs SMC Pvt Ltd for tech agencies in Pakistan. Analyze 0%–35% personal slabs vs 20% SME corporate tax,...",
        "href": "/blogs/sole-proprietor-vs-smc-pvt-ltd-pakistan-tech-tax/"
      }
    ],
    "glossary": [
      {
        "term": "FBR Active Taxpayer List (ATL)",
        "description": "The Active Taxpayer List (ATL) is an official central register maintained by Pakistan's Federal Board of Revenue (FBR) listing...",
        "href": "/knowledge/glossary/fbr-atl/"
      },
      {
        "term": "IRIS (FBR) — Integrated Revenue Information System",
        "description": "IRIS stands for Integrated Revenue Information System, the official web-based tax administration portal operated by Pakistan's...",
        "href": "/knowledge/glossary/iris-fbr/"
      },
      {
        "term": "PTA Mobile Tax & Customs Duty",
        "description": "PTA Mobile Tax is a statutory import levy and customs duty collected by FBR and the Pakistan Telecommunication Authority (PTA)...",
        "href": "/knowledge/glossary/pta-mobile-tax/"
      },
      {
        "term": "Section 149 (Salary Withholding Tax)",
        "description": "Section 149 of Pakistan's Income Tax Ordinance 2001 mandates that employers deduct income tax at source from employee salaries...",
        "href": "/knowledge/glossary/section-149/"
      },
      {
        "term": "Urban Immovable Property Tax (UIPT)",
        "description": "Urban Immovable Property Tax (UIPT) is a provincial levy in Pakistan charged annually on land, houses, and commercial property...",
        "href": "/knowledge/glossary/uip-tax/"
      }
    ],
    "comparisons": [],
    "faqHub": "/countries/pakistan/faqs/"
  },
  "philippines": {
    "guides": [
      {
        "title": "Philippines 12% VAT Guide: BIR Input vs Output Tax & 3M Threshold",
        "description": "Complete guide to Philippines 12% Value-Added Tax (VAT). Learn how BIR input and output taxes work, the PHP 3,000,000 registration...",
        "href": "/blogs/philippines-12-percent-vat-bir-guide/"
      },
      {
        "title": "Philippines Freelancer Tax Guide: 8% Flat Rate vs Graduated BIR Rates",
        "description": "Comprehensive tax guide for Philippine freelancers, remote workers, and self-employed professionals. Compare the 8% flat income tax...",
        "href": "/blogs/philippines-freelancer-tax-rate-8-percent-bir-guide/"
      },
      {
        "title": "Philippines Income Tax Brackets 2026: TRAIN Law Slabs & Net Pay",
        "description": "Complete guide to Philippines income tax brackets under the updated TRAIN Law. Learn revised tax slabs, 13th-month pay exemptions,...",
        "href": "/blogs/philippines-income-tax-brackets-train-law-guide/"
      }
    ],
    "glossary": [],
    "comparisons": [],
    "faqHub": "/countries/philippines/faqs/"
  },
  "new-zealand": {
    "guides": [
      {
        "title": "How to File an NZ IRD Tax Return (IR3 & myIR 2026)",
        "description": "File your New Zealand IRD income tax return (Form IR3) in myIR: July 7 & March 31 deadlines, IR3 vs auto-assessment, PAYE, $5k...",
        "href": "/blogs/how-to-file-new-zealand-income-tax-return-ird-guide/"
      },
      {
        "title": "New Zealand Income Tax for Foreigners, Expats, Students & Non-Residents: IRD Guide",
        "description": "Complete tax guide for expats, foreign workers, non-residents, working holiday visa holders, international students, and Indian...",
        "href": "/blogs/new-zealand-income-tax-for-expats-foreigners-non-residents/"
      },
      {
        "title": "New Zealand Income Tax Rates & Brackets (2025–2026): Complete IRD Tax Guide",
        "description": "Comprehensive guide to New Zealand personal income tax rates, tax brackets (10.5% to 39%), IRD tax codes, marginal vs effective...",
        "href": "/blogs/new-zealand-income-tax-rates-brackets-2025-2026/"
      },
      {
        "title": "New Zealand Tax Treaties & Global Tax Comparison: NZ vs. USA, Australia, UK & Canada",
        "description": "Complete guide to New Zealand Double Tax Agreements (DTAs) with the US, Australia, UK, and Canada. Compare tax brackets,...",
        "href": "/blogs/new-zealand-tax-treaties-us-australia-uk-canada-comparison/"
      },
      {
        "title": "New Zealand Corporate & Family Trust Tax Guide: Company Tax Rates, Beneficiary Distributions & FBT",
        "description": "Complete IRD guide to corporate income tax in New Zealand (28%), company tax structures, Family Trust tax rate increases (39%),...",
        "href": "/blogs/nz-corporate-business-family-trust-tax-guide/"
      },
      {
        "title": "New Zealand Secondary Income & Side Hustle Tax Guide: Uber, Freelancing, Tax Codes & Rates",
        "description": "Complete guide to paying tax on secondary income, Uber, Uber Eats, and side hustles in New Zealand. Explains IRD tax codes (IR330),...",
        "href": "/blogs/nz-secondary-income-uber-side-hustle-tax-guide/"
      }
    ],
    "glossary": [],
    "comparisons": [],
    "faqHub": "/countries/new-zealand/faqs/"
  }
};
