import enUi from "./translations/en.json";
import hiUi from "./translations/hi.json";
import esUi from "./translations/es.json";
import frUi from "./translations/fr.json";
import deUi from "./translations/de.json";
import zhUi from "./translations/zh.json";
import zhTwUi from "./translations/zh-TW.json";
import jaUi from "./translations/ja.json";
import arUi from "./translations/ar.json";
import ptUi from "./translations/pt.json";
import ruUi from "./translations/ru.json";

import enCalc from "./calculators/en.json";
import hiCalc from "./calculators/hi.json";
import esCalc from "./calculators/es.json";
import frCalc from "./calculators/fr.json";
import deCalc from "./calculators/de.json";
import zhCalc from "./calculators/zh.json";
import zhTwCalc from "./calculators/zh-TW.json";
import jaCalc from "./calculators/ja.json";
import arCalc from "./calculators/ar.json";
import ptCalc from "./calculators/pt.json";
import ruCalc from "./calculators/ru.json";

export const languages = {
  en: "English (EN)",
  hi: "हिन्दी (HI)",
  es: "Español (ES)",
  fr: "Français (FR)",
  de: "Deutsch (DE)",
  zh: "简体中文 (ZH)",
  "zh-tw": "繁體中文 (ZH-TW)",
  ja: "日本語 (JA)",
  ar: "العربية (AR)",
  pt: "Português (PT)",
  ru: "Русский (RU)",
} as const;

export type UiLocale = keyof typeof languages;

export const defaultLang: UiLocale = "en";
export const showDefaultLang = false;

export const nonDefaultLangs: Exclude<UiLocale, "en">[] = [
  "hi",
  "es",
  "fr",
  "de",
  "zh",
  "zh-tw",
  "ja",
  "ar",
  "pt",
  "ru",
];

/** Exact hreflang attributes matching every language present in the language selector */
export const hreflangMap: Record<UiLocale, string> = {
  en: "en",
  hi: "hi",
  es: "es",
  fr: "fr",
  de: "de",
  zh: "zh",
  "zh-tw": "zh-TW",
  ja: "ja",
  ar: "ar",
  pt: "pt",
  ru: "ru",
};

/** BCP-47 html[lang] tags */
export const htmlLangMap: Record<UiLocale, string> = {
  en: "en",
  hi: "hi",
  es: "es",
  fr: "fr",
  de: "de",
  zh: "zh-Hans",
  "zh-tw": "zh-Hant",
  ja: "ja",
  ar: "ar",
  pt: "pt",
  ru: "ru",
};

/** Open Graph locale strings */
export const ogLocaleMap: Record<UiLocale, string> = {
  en: "en_US",
  hi: "hi_IN",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  zh: "zh_CN",
  "zh-tw": "zh_TW",
  ja: "ja_JP",
  ar: "ar_AR",
  pt: "pt_BR",
  ru: "ru_RU",
};

/** Short header badge labels */
export const shortLangLabelMap: Record<UiLocale, string> = {
  en: "EN",
  hi: "HI",
  es: "ES",
  fr: "FR",
  de: "DE",
  zh: "ZH",
  "zh-tw": "ZH-TW",
  ja: "JA",
  ar: "AR",
  pt: "PT",
  ru: "RU",
};

/** Stored localStorage lang code compatibility ("zh-TW" <-> "zh-tw") */
export function toStorageLangCode(locale: UiLocale): string {
  return locale === "zh-tw" ? "zh-TW" : locale;
}

export function normalizeLocale(raw: string | undefined | null): UiLocale {
  if (!raw) return defaultLang;
  const lower = raw.toLowerCase();
  if (lower === "zh-tw" || lower === "zh-hant") return "zh-tw";
  if (lower in languages) return lower as UiLocale;
  return defaultLang;
}

export const ui: Record<UiLocale, Record<string, string>> = {
  en: { ...(enUi as Record<string, string>), ...(enCalc as Record<string, string>) },
  hi: { ...(hiUi as Record<string, string>), ...(hiCalc as Record<string, string>) },
  es: { ...(esUi as Record<string, string>), ...(esCalc as Record<string, string>) },
  fr: { ...(frUi as Record<string, string>), ...(frCalc as Record<string, string>) },
  de: { ...(deUi as Record<string, string>), ...(deCalc as Record<string, string>) },
  zh: { ...(zhUi as Record<string, string>), ...(zhCalc as Record<string, string>) },
  "zh-tw": { ...(zhTwUi as Record<string, string>), ...(zhTwCalc as Record<string, string>) },
  ja: { ...(jaUi as Record<string, string>), ...(jaCalc as Record<string, string>) },
  ar: { ...(arUi as Record<string, string>), ...(arCalc as Record<string, string>) },
  pt: { ...(ptUi as Record<string, string>), ...(ptCalc as Record<string, string>) },
  ru: { ...(ruUi as Record<string, string>), ...(ruCalc as Record<string, string>) },
};
