---
term: "Value-Added Tax (VAT)"
seoTitle: "Value-Added Tax (VAT): Rates, Formula & Filing | Finsiva"
seoDescription: "Understand Value-Added Tax (VAT), how output VAT and input VAT credits work, UK and EU rate tiers, zero-rated vs. exempt supplies, and VAT return compliance."
category: "Income Tax"
definition: "Value-Added Tax (VAT) is an indirect consumption tax assessed incrementally on the value added to goods and services at each stage of production and distribution. Over 160 countries—including the UK, EU member states, and the Philippines—operate VAT systems."
examples:
  - "A UK VAT-registered agency billing £1,000 for consulting adds 20% standard VAT (£200) for a £1,200 gross invoice, then deducts £80 of input VAT paid on software and equipment before remitting £120 to HMRC."
  - "In the Philippines, VAT-registered enterprises with annual gross sales above ₱3 million apply a 12% VAT rate and file quarterly BIR Form 2550Q returns."
faqs:
  - question: "What is the difference between zero-rated VAT and VAT-exempt supplies?"
    answer: "Both charge 0% VAT to the end buyer, but zero-rated supplies (such as UK basic groceries, books, and exports) remain taxable supplies that allow the seller to reclaim input VAT on business costs. VAT-exempt supplies (such as financial services, insurance, or residential rent) do not allow input VAT recovery."
  - question: "How do you add or remove 20% VAT from a price?"
    answer: "To add 20% VAT to a net figure, multiply by 1.20. To strip 20% VAT out of a VAT-inclusive gross total, divide the gross amount by 1.20 to find the net price—or divide the gross total by 6 to isolate the VAT portion directly."
  - question: "What is the UK VAT registration threshold?"
    answer: "Since April 1, 2024, UK businesses must register for VAT with HMRC if their VAT-taxable turnover exceeded £90,000 over the preceding 12 rolling months or is expected to exceed £90,000 within the next 30 days alone."
  - question: "How does the VAT reverse charge work on B2B services?"
    answer: "Under the reverse charge mechanism for cross-border B2B services or specific domestic sectors (such as UK construction), the supplier issues an invoice without charging VAT, and the business customer accounts for both Output VAT and corresponding Input VAT on its own VAT return."
relatedGuides:
  - "gst-vs-vat"
relatedCalculators:
  - "VAT Calculator"
relatedGlossary:
  - "gst"
---

## Definition

**Value-Added Tax (VAT)** is a multi-stage indirect tax levied on the incremental value created at every step of manufacturing, wholesaling, and retail distribution. Unlike a US-style retail sales tax collected solely at the final checkout register, VAT is collected fractionally throughout the supply chain, with businesses acting as collection agents via input tax credits.

## VAT Formula, Supply Tiers, and Rate Structure

Every VAT-registered entity calculates its periodic remittance to the tax authority (such as HMRC in the UK) as:

```text
Net VAT Payable (or Refund) = Output VAT Charged on Sales - Recoverable Input VAT on Purchases

Add VAT (at rate r):     Gross = Net × (1 + r)
Extract VAT (at rate r): Net   = Gross ÷ (1 + r)   |   VAT = Gross - Net
```

For the United Kingdom's standard **20%** VAT rate, extracting VAT from a gross receipt simplifies to dividing by **1.20** for the net amount, or dividing the gross figure by **6** (`0.20 ÷ 1.20 = 1/6`) to get the exact VAT component.

Across European Union member states, EU directives require a minimum standard VAT rate of **15%**, with actual national rates spanning **17%** (Luxembourg) to **27%** (Hungary). In Southeast Asia, the Philippines enforces a **12%** VAT, whereas Malaysia applies a single-stage Sales and Service Tax rather than VAT—modeled in our [Malaysia SST Calculator](/countries/malaysia/sst/sst-calculator/).

## UK & EU VAT Supply Classifications Compared

| VAT Category | UK Rate | Typical Goods & Services | Can Business Reclaim Input VAT? |
| :--- | :--- | :--- | :--- |
| **Standard Rate** | 20% | Electronics, consulting, restaurant dining, clothing | Yes — full recovery |
| **Reduced Rate** | 5% | Domestic gas/electricity, child car seats, home energy-saving materials | Yes — full recovery |
| **Zero-Rated** | 0% | Most basic foods, books/newspapers, children's clothing, exports | Yes — qualifies for VAT refunds |
| **Exempt** | No VAT | Insurance, financial services, postage stamps, education, residential rent | No — input VAT is blocked |

## Worked Numerical Example: Multi-Stage UK VAT & Extraction

Consider a three-step UK supply chain under the **20% standard VAT rate**:

1. **Component Supplier -> Manufacturer:** Invoices **£400** net plus **20% VAT (£80)** = **£480** gross, paying **£80** to HMRC.
2. **Manufacturer -> Retailer:** Sells finished equipment for **£1,000** net plus **20% VAT (£200)** = **£1,200** gross, reclaiming **£80** input VAT and remitting **£120** (`£200 - £80`).
3. **Retailer -> Consumer:** Sells for **£1,500** net plus **20% VAT (£300)** = **£1,800** gross, reclaiming **£200** input VAT and remitting **£100** (`£300 - £200`).
4. **Total Revenue Collected:** `£80 + £120 + £100 = £300`—exactly 20% of the final **£1,500** net price.

To extract VAT from a **£1,800** gross receipt at 20%: `Net Cost = £1,800 ÷ 1.20 = £1,500`, and `Input VAT = £1,800 ÷ 6 = £300`.

## Compliance, Making Tax Digital, and Filing Notes

- **UK Registration & MTD:** Businesses exceeding **£90,000** in rolling 12-month taxable turnover must register with HMRC and file quarterly **Making Tax Digital (MTD)** returns via compatible software within 1 month and 7 days of quarter-end.
- **Small Business Schemes:** Eligible firms may use the Flat Rate Scheme (≤ £150,000) or Cash Accounting (≤ £1.35 million) to simplify VAT reporting.
- **Valid VAT Invoices:** Buyers must retain invoices showing the supplier's VAT number, tax point date, net value, and VAT rate to reclaim input tax.
- **EU & Philippines:** EU e-commerce sellers use the **One Stop Shop (OSS)** portal, while Philippine VAT filers submit quarterly **BIR Form 2550Q** returns.

## Related Terms

- [Goods and Services Tax (GST)](/knowledge/glossary/gst/) — The consumption tax framework used in India, Singapore, Australia, and Canada.
- [GST vs. VAT Guide](/knowledge/gst-vs-vat/) — Structural comparison of VAT and GST credit-invoice models.
- [Philippines 12% VAT BIR Guide](/blogs/philippines-12-percent-vat-bir-guide/) — Regional VAT compliance rules and exemptions.

## Frequently Asked Questions

### What is the difference between zero-rated VAT and VAT-exempt supplies?
Zero-rated items are taxable supplies taxed at 0%, meaning the seller can still reclaim input VAT paid on business overhead. Exempt supplies fall outside the VAT credit chain, blocking input VAT recovery.

### How do you add or remove 20% VAT from a price?
Multiply a net price by `1.20` to add 20% VAT. Divide a VAT-inclusive total by `1.20` to find the net price, or divide the inclusive amount by `6` to compute the embedded VAT directly.

### What is the UK VAT registration threshold?
The UK mandatory VAT registration threshold is **£90,000** of taxable turnover on a rolling 12-month basis (or expected within a single 30-day period). Voluntary registration is permitted below £90,000.

### How does the VAT reverse charge work on B2B services?
Instead of the overseas or domestic supplier charging VAT, the VAT-registered business customer self-assesses Output VAT and claims offsetting Input VAT simultaneously on its VAT return.

---

Add or extract VAT accurately using our [UK VAT Calculator](/countries/united-kingdom/vat/vat-calculator/), [India GST Calculator](/countries/india/gst/gst-calculator/), or [Malaysia SST Calculator](/countries/malaysia/sst/sst-calculator/).
