import type { UiLocale } from "./ui";

export interface CalcContentSection {
  title: string;
  html?: string;
  steps?: string[];
}

export interface LocalizedCalcEntry {
  overview?: CalcContentSection;
  howToUse?: CalcContentSection;
  understandingResults?: CalcContentSection;
  formula?: CalcContentSection;
  workedExample?: CalcContentSection;
  benefits?: CalcContentSection;
  limitations?: CalcContentSection;
  taxSlabs?: CalcContentSection;
  commonMistakes?: CalcContentSection;
  faq?: Array<{ question: string; answer: string }>;
}

export interface LocalizedCalcBundle {
  calcContent: Record<string, LocalizedCalcEntry>;
  ruleExamples: Record<string, { title: string; explanation: string }>;
}

const calcCache = new Map<string, LocalizedCalcBundle>();
const countryCache = new Map<string, Record<string, Record<string, any>>>();

export async function getLocalizedCalcBundle(lang: UiLocale): Promise<LocalizedCalcBundle | null> {
  if (lang === "en") return null;
  const cached = calcCache.get(lang);
  if (cached) return cached;

  let mod: { default: LocalizedCalcBundle } | null = null;
  switch (lang) {
    case "hi": mod = (await import("./pages/hi/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
    case "es": mod = (await import("./pages/es/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
    case "fr": mod = (await import("./pages/fr/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
    case "de": mod = (await import("./pages/de/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
    case "zh": mod = (await import("./pages/zh/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
    case "zh-tw": mod = (await import("./pages/zh-tw/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
    case "ja": mod = (await import("./pages/ja/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
    case "ar": mod = (await import("./pages/ar/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
    case "pt": mod = (await import("./pages/pt/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
    case "ru": mod = (await import("./pages/ru/calcContent.json")) as unknown as { default: LocalizedCalcBundle }; break;
  }
  const bundle = mod?.default || null;
  if (bundle) calcCache.set(lang, bundle);
  return bundle;
}

export async function getLocalizedCountryMeta<T extends Record<string, any>>(
  country: T,
  lang: UiLocale
): Promise<T> {
  if (lang === "en") return country;
  let allMeta = countryCache.get(lang);
  if (!allMeta) {
    let mod: { default: Record<string, Record<string, any>> } | null = null;
    switch (lang) {
      case "hi": mod = await import("./pages/hi/countriesMeta.json"); break;
      case "es": mod = await import("./pages/es/countriesMeta.json"); break;
      case "fr": mod = await import("./pages/fr/countriesMeta.json"); break;
      case "de": mod = await import("./pages/de/countriesMeta.json"); break;
      case "zh": mod = await import("./pages/zh/countriesMeta.json"); break;
      case "zh-tw": mod = await import("./pages/zh-tw/countriesMeta.json"); break;
      case "ja": mod = await import("./pages/ja/countriesMeta.json"); break;
      case "ar": mod = await import("./pages/ar/countriesMeta.json"); break;
      case "pt": mod = await import("./pages/pt/countriesMeta.json"); break;
      case "ru": mod = await import("./pages/ru/countriesMeta.json"); break;
    }
    allMeta = mod?.default || {};
    countryCache.set(lang, allMeta);
  }

  const overlay = allMeta[country.slug];
  if (!overlay || Object.keys(overlay).length === 0) return country;

  const localizedTaxCategories = Array.isArray(country.taxCategories)
    ? country.taxCategories.map((cat: any) => ({
        ...cat,
        description: overlay.taxCategoryDescs?.[cat.slug] || cat.description,
      }))
    : country.taxCategories;

  return {
    ...country,
    taxSystemSummary: overlay.taxSystemSummary || country.taxSystemSummary,
    overview: overlay.overview || country.overview,
    filingDeadline: overlay.filingDeadline || country.filingDeadline,
    paymentDeadline: overlay.paymentDeadline || country.paymentDeadline,
    employerWithholding: overlay.employerWithholding || country.employerWithholding,
    standardDeductions: overlay.standardDeductions || country.standardDeductions,
    educationalDisclaimer: overlay.educationalDisclaimer || country.educationalDisclaimer,
    calculationMethodology: overlay.calculationMethodology || country.calculationMethodology,
    dataSources: overlay.dataSources || country.dataSources,
    taxSystemOverview: overlay.taxSystemOverview || country.taxSystemOverview,
    taxSystemDetails: overlay.taxSystemDetails || country.taxSystemDetails,
    currentTaxBrackets: overlay.currentTaxBrackets || country.currentTaxBrackets,
    majorDeductions: overlay.majorDeductions || country.majorDeductions,
    credits: overlay.credits || country.credits,
    exemptions: overlay.exemptions || country.exemptions,
    whoShouldUse: overlay.whoShouldUse || country.whoShouldUse,
    howToUseSteps: overlay.howToUseSteps || country.howToUseSteps,
    countryFAQs: overlay.countryFAQs || country.countryFAQs,
    taxCategories: localizedTaxCategories,
  };
}
