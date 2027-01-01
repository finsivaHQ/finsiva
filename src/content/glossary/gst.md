---
term: "Goods and Services Tax (GST)"
seoTitle: "Goods and Services Tax (GST): Rates & ITC Guide | Finsiva"
seoDescription: "Learn how Goods and Services Tax (GST) works across India, Singapore, Australia, and Canada, including tax slabs, Input Tax Credit (ITC), and invoice math."
category: "Income Tax"
definition: "Goods and Services Tax (GST) is a multi-stage, destination-based consumption tax applied to most goods and services sold for domestic consumption. GST is used in India, Singapore, Australia, Canada, New Zealand, and Pakistan."
examples:
  - "In India, an intra-state sale of software consulting services at the 18% standard slab splits GST evenly into 9% CGST and 9% SGST, while inter-state invoices charge 18% IGST."
  - "In Singapore, GST-registered businesses charge 9% GST on taxable supplies and deduct GST incurred on business purchases on their quarterly IRAS Form F5 return."
faqs:
  - question: "How does Goods and Services Tax (GST) avoid double taxation?"
    answer: "GST prevents tax cascading through Input Tax Credit (ITC). Every registered business charges Output GST on sales and subtracts Input GST paid on qualifying business purchases, remitting only the net tax on value added at that stage."
  - question: "What is the difference between CGST, SGST, and IGST in India?"
    answer: "In India's dual GST model, intra-state transactions (buyer and seller in the same state) split tax 50/50 into Central GST (CGST) and State GST (SGST). Inter-state supplies and imports charge Integrated GST (IGST), collected by the Centre and apportioned to the destination state."
  - question: "How do you calculate GST-exclusive and GST-inclusive prices?"
    answer: "To add GST to a base price, multiply by (1 + GST rate), such as 1.18 for 18% GST. To extract GST from a tax-inclusive total, divide the gross amount by (1 + GST rate) to find the net price, then subtract it from the gross total."
  - question: "When is GST registration mandatory for businesses?"
    answer: "Mandatory registration depends on national turnover thresholds: S$1 million in Singapore, NZ$60,000 in New Zealand, AUD 75,000 in Australia, CAD 30,000 in Canada, and ₹40 lakh for goods or ₹20 lakh for services in most Indian states."
relatedGuides:
  - "gst-vs-vat"
relatedCalculators:
  - "GST Calculator"
relatedGlossary:
  - "vat"
---

## Definition

**Goods and Services Tax (GST)** is a comprehensive, multi-stage, destination-based indirect tax levied on the supply of goods and services for domestic consumption. By unifying fragmented excise, service, and state sales levies into a single credit-invoice system, GST eliminates "tax-on-tax" cascading across modern supply chains.

## Multi-Stage Formula and Global GST Rate Structures

Registered businesses collect **Output GST** from customers and offset **Input Tax Credit (ITC)** paid on business inputs:

```text
Net GST Payable = Output GST Collected - Eligible Input Tax Credit (ITC)

Add GST (Exclusive -> Inclusive): Gross Price = Net Price × (1 + r)
Remove GST (Inclusive -> Net):    Net Price   = Gross Price ÷ (1 + r)
```

While the credit mechanism is universal, rate architecture varies by country:

- **India (Multi-Slab Dual GST):** Uses **0%** (unprocessed food grains, milk), **5%** (essentials, edible oils), **12%** (processed foods, selected electronics), **18%** (standard slab for IT, agencies, and most services), and **28%** (luxury vehicles, tobacco, plus compensation cess). Intra-state bills split into **CGST + SGST**, while cross-state bills use **IGST**.
- **Singapore (Single Broad-Based Rate):** Levies a flat **9%** GST on domestic supplies, imported goods, and low-value overseas digital/physical imports under the Overseas Vendor Registration regime.
- **Pakistan (Federal Sales Tax / GST):** Charges a standard **18%** federal sales tax on taxable goods under the Sales Tax Act 1990 alongside separate provincial service tax authorities.
- **Malaysia Exception:** Malaysia repealed GST in 2018 and operates a single-stage **Sales and Service Tax (SST)**—estimate amounts using our [Malaysia SST Calculator](/countries/malaysia/sst/sst-calculator/).

## GST Systems Worldwide Compared

| Country | Standard GST Rate | Reduced / Other Rates | Mandatory Registration Threshold | Tax Authority |
| :--- | :--- | :--- | :--- | :--- |
| **India** | 18% | 0%, 5%, 12%, 28% | ₹40 lakh goods / ₹20 lakh services (₹10L special states) | CBIC / GST Council |
| **Singapore** | 9% | 0% (exports, international services) | S$1,000,000 annual taxable turnover | IRAS |
| **Australia** | 10% | 0% (GST-free food, health, exports) | AUD 75,000 (AUD 150,000 non-profits) | ATO |
| **New Zealand** | 15% | 0% (exports, financial services exempt) | NZD 60,000 in 12 months | IRD |
| **Canada** | 5% (Federal) | 13%–15% combined HST in participating provinces | CAD 30,000 over 4 quarters | CRA |
| **Pakistan** | 18% | Zero-rated & Sixth Schedule exemptions | PKR 10 million turnover (manufacturers) / Tier-1 retailers | FBR |

## Worked Numerical Example: Supply Chain ITC & Reverse GST Math

Assume an Indian supply chain under the **18% standard GST slab**:

1. **Supplier -> Manufacturer:** Sells raw materials for **₹4,000** plus 18% GST (**₹720**) = **₹4,720**, remitting **₹720** to the government.
2. **Manufacturer -> Wholesaler:** Bills **₹10,000** plus 18% GST (**₹1,800**) = **₹11,800**, claiming **₹720** ITC and paying **₹1,080** net GST (`₹1,800 - ₹720`).
3. **Wholesaler -> Consumer:** Bills **₹14,000** plus 18% GST (**₹2,520**) = **₹16,520**, claiming **₹1,800** ITC and remitting **₹720** (`₹2,520 - ₹1,800`).
4. **Total Tax Collected:** `₹720 + ₹1,080 + ₹720 = ₹2,520`—exactly **18%** of the final **₹14,000** retail price.

For a GST-inclusive **₹16,520** invoice at 18%, divide by `1.18`: `Base = ₹16,520 ÷ 1.18 = ₹14,000`, and `Embedded GST = ₹2,520`.

## Compliance, E-Invoicing, and Filing Notes

- **India GSTR-2B Matching:** Businesses report sales in **GSTR-1** (11th) and pay net tax via **GSTR-3B** (20th); ITC must appear in **GSTR-2B**, with Section 17(5) blocking personal and employee food credits.
- **Singapore IRAS Form F5:** Registered firms file quarterly **Form F5** returns on **myTax Portal** within one month after period-end.
- **Pakistan FBR STRN:** Registered businesses submit monthly sales tax returns via [FBR IRIS](/knowledge/glossary/iris-fbr/) by the **18th**.

## Related Terms

- [Value-Added Tax (VAT)](/knowledge/glossary/vat/) — The consumption tax model used in the UK, EU, and Philippines.
- [GST vs. VAT Guide](/knowledge/gst-vs-vat/) — Detailed structural comparison between GST and VAT regimes.
- [India GST Complete Guide](/blogs/gst-complete-guide-india/), [Singapore GST Rate Guide](/blogs/singapore-gst-rate-2026-guide/), and [Pakistan Sales Tax Guide](/blogs/pakistan-sales-tax-guide/).

## Frequently Asked Questions

### How does Goods and Services Tax (GST) avoid double taxation?
Every business in the supply chain receives an Input Tax Credit for GST paid on raw materials, rent, and business services, ensuring tax is remitted only on incremental value added at each step.

### What is the difference between CGST, SGST, and IGST in India?
Same-state transactions divide GST equally into Central GST (CGST) and State GST (SGST). Cross-state sales and imports apply Integrated GST (IGST), preventing revenue loss for consuming states.

### How do you calculate GST-exclusive and GST-inclusive prices?
Multiply a net price by `(1 + rate)` to add GST, or divide a GST-inclusive price by `(1 + rate)` to isolate the pre-tax base amount.

### When is GST registration mandatory for businesses?
Registration triggers once taxable turnover exceeds statutory limits—such as ₹20/40 lakh in India, S$1 million in Singapore, AUD 75,000 in Australia, or NZ$60,000 in New Zealand—or earlier for inter-state sellers and importers.

---

Calculate inclusive and exclusive amounts instantly with our [India GST Calculator](/countries/india/gst/gst-calculator/), [Singapore GST Calculator](/countries/singapore/gst/gst-calculator/), [Pakistan GST Calculator](/countries/pakistan/sales-tax/gst-calculator/), or [Malaysia SST Calculator](/countries/malaysia/sst/sst-calculator/).
