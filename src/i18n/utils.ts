import { countries } from "../data/countries";
import { businessTools } from "../data/businessTools";
import {
  defaultLang,
  hreflangMap,
  languages,
  normalizeLocale,
  showDefaultLang,
  ui,
  type UiLocale,
} from "./ui";

const CORE_STATIC_PATHS = [
  "/",
  "/tools/",
  "/countries/",
  "/dave-ramsey-retirement-calculator/",
  "/knowledge/",
  "/settings/",
  "/about/",
  "/contact/",
  "/privacy/",
  "/terms/",
];

const LOCALIZED_CORE_PATHS: Set<string> = new Set([
  ...CORE_STATIC_PATHS,
  ...businessTools.map((bt) => `/tools/${bt.slug}/`),
  ...countries.map((c) => `/countries/${c.slug}/`),
  ...countries.flatMap((c) =>
    c.taxCategories.flatMap((cat) =>
      cat.calculators.map((calc) => `/countries/${c.slug}/${cat.slug}/${calc.slug}/`)
    )
  ),
]);

function normalizeTrailingPath(p: string): string {
  if (!p || p === "/") return "/";
  const clean = p.startsWith("/") ? p : `/${p}`;
  return clean.endsWith("/") ? clean : `${clean}/`;
}

/** Extracts the active Astro i18n locale from a URL pathname. */
export function getLangFromUrl(url: URL): UiLocale {
  const [, segment] = url.pathname.split("/");
  if (!segment) return defaultLang;
  const candidate = normalizeLocale(segment);
  if (candidate !== defaultLang && segment.toLowerCase() === candidate) {
    return candidate;
  }
  return defaultLang;
}

/** Strips any leading locale prefix (e.g. /es/, /zh-tw/) from a pathname. */
export function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split("/");
  const maybeLocale = parts[1]?.toLowerCase();
  if (maybeLocale && maybeLocale !== defaultLang && maybeLocale in languages) {
    const rest = "/" + parts.slice(2).join("/");
    return normalizeTrailingPath(rest);
  }
  return normalizeTrailingPath(pathname);
}

/** Returns true if a path has localized multi-language static routes generated under /[lang]/. */
export function isLocalizedCorePath(pathname: string): boolean {
  const basePath = stripLocalePrefix(pathname);
  return LOCALIZED_CORE_PATHS.has(basePath);
}

/** Canonical Astro i18n translation helper with optional {var} interpolation. */
export function useTranslations(lang: UiLocale) {
  const dict = ui[lang] || ui[defaultLang];
  const fallback = ui[defaultLang];
  return function t(key: string, vars?: Record<string, string | number>): string {
    let text = dict[key] ?? fallback[key] ?? key;
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, (_, k) =>
        vars[k] !== undefined ? String(vars[k]) : `{${k}}`
      );
    }
    return text;
  };
}

/** Translates an internal URL path to the active or target locale prefix when localized routes exist. */
export function useTranslatedPath(lang: UiLocale) {
  return function translatePath(path: string, targetLang: string = lang): string {
    if (!path || path.startsWith("http://") || path.startsWith("https://") || path.startsWith("mailto:") || path.startsWith("#")) {
      return path;
    }

    const hashIdx = path.indexOf("#");
    const hash = hashIdx >= 0 ? path.slice(hashIdx) : "";
    const withoutHash = hashIdx >= 0 ? path.slice(0, hashIdx) : path;

    const queryIdx = withoutHash.indexOf("?");
    const query = queryIdx >= 0 ? withoutHash.slice(queryIdx) : "";
    const purePath = queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash;

    const cleanBase = stripLocalePrefix(purePath);
    const l = normalizeLocale(targetLang);

    // Only prefix routes that actually exist under /[lang]/... to avoid broken 404 links
    if (!isLocalizedCorePath(cleanBase)) {
      return `${cleanBase}${query}${hash}`;
    }

    const localized =
      !showDefaultLang && l === defaultLang
        ? cleanBase
        : cleanBase === "/"
          ? `/${l}/`
          : `/${l}${cleanBase}`;

    return `${localized}${query}${hash}`;
  };
}

export interface HreflangAlternate {
  hreflang: string;
  href: string;
  locale: UiLocale | "x-default";
}

/** Builds complete bidirectional hreflang links for all 11 supported languages + x-default. */
export function getHreflangAlternates(pathname: string, siteUrl = "https://finsiva.com"): HreflangAlternate[] {
  const cleanSite = siteUrl.replace(/\/+$/, "");
  const cleanBase = stripLocalePrefix(pathname);

  if (!isLocalizedCorePath(cleanBase)) {
    const enHref = `${cleanSite}${cleanBase}`;
    return [
      { hreflang: "en", href: enHref, locale: "en" },
      { hreflang: "x-default", href: enHref, locale: "x-default" },
    ];
  }

  const translateDefault = useTranslatedPath("en");
  const alternates: HreflangAlternate[] = (Object.keys(languages) as UiLocale[]).map((loc) => {
    const locPath = translateDefault(cleanBase, loc);
    return {
      hreflang: hreflangMap[loc],
      href: `${cleanSite}${locPath}`,
      locale: loc,
    };
  });

  alternates.push({
    hreflang: "x-default",
    href: `${cleanSite}${cleanBase}`,
    locale: "x-default",
  });

  return alternates;
}

const COUNTRY_CALC_NAMES: Set<string> = new Set(
  countries.flatMap((c) => c.taxCategories.flatMap((cat) => cat.calculators.map((calc) => calc.name)))
);
const BIZ_TOOL_NAME_RE = /^biz\.[^.]+\.name$/;
const BIZ_TOOL_CLIENT_RE = /^(wb|biz_doc|biz_acct|biz_cc|biz_inv|biz_fx|cur)\./;
const SSR_DOTTED_RE = /^(about|privacy|terms|editorial|methodology|contact|footer|home|countries|country|guide|knowledge|sidebar|header|categories|settings|tools|calculator|cat|faq|disclaimer|error|pages|common|vote|biz_ui)\./;

/** Returns route-scoped compact localized dictionary for client-side scripts. */
export function getClientDictionary(lang: UiLocale, pathname?: string): Record<string, string> {
  const merged = lang === defaultLang ? ui.en : { ...ui.en, ...(ui[lang] || {}) };
  const clean = pathname ? stripLocalePrefix(pathname) : "";
  const parts = clean.split("/").filter(Boolean);

  // Country category and calculator routes use wb.* keys in public/scripts/calc-engine.js (~4 KB)
  if (parts[0] === "countries" && parts.length >= 3) {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(merged)) {
      if (k.startsWith("wb.")) out[k] = v;
    }
    return out;
  }

  // Homepage and /tools/ index only need recent/favorite tool names + wb.* (~10 KB)
  if (clean === "/" || clean === "/tools/") {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(merged)) {
      if (k.startsWith("wb.") || BIZ_TOOL_NAME_RE.test(k) || COUNTRY_CALC_NAMES.has(k)) {
        out[k] = v;
      }
    }
    return out;
  }

  // Individual /tools/<slug>/ pages need business tool client keys + wb.* (~22 KB)
  if (parts[0] === "tools" && parts.length >= 2) {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(merged)) {
      if (
        BIZ_TOOL_CLIENT_RE.test(k) ||
        (!k.startsWith("biz.") && !SSR_DOTTED_RE.test(k) && !k.includes(".") && k.length <= 75)
      ) {
        out[k] = v;
      }
    }
    return out;
  }

  // Dave Ramsey Retirement Calculator needs dave.* + wb.* (~6 KB)
  if (clean === "/dave-ramsey-retirement-calculator/") {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(merged)) {
      if (k.startsWith("dave.") || k.startsWith("wb.")) out[k] = v;
    }
    return out;
  }

  // Static pages/blogs/glossary don't execute calculator scripts; [data-i18n] override lazy-loads /i18n/[lang].json if needed
  return {};
}

export function getAllLocalizedPathsList(): string[] {
  return Array.from(LOCALIZED_CORE_PATHS);
}
