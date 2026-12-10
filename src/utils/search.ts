import { businessTools } from "../data/businessTools";

export interface SearchItem {
  id: string;
  title: string;
  category: "Calculator" | "Country" | "Guide" | "Glossary";
  description: string;
  url: string;
  keywords?: string[];
}

export interface SearchState {
  query: string;
  results: SearchItem[];
  selectedIndex: number;
  isOpen: boolean;
}

export function buildSearchItems(
  taxRules: Array<{
    id: string;
    countrySlug: string;
    categorySlug: string;
    calculatorSlug: string;
    name: string;
    description: string;
  }>,
  countries: Array<{
    slug: string;
    name: string;
    overview: string;
  }>,
  guides: Array<{
    id: string;
    data: {
      title: string;
      description: string;
      category: string;
    };
  }>,
  glossary: Array<{
    id: string;
    data: {
      term: string;
      definition: string;
      category: string;
    };
  }>
): SearchItem[] {
  const items: SearchItem[] = [];

  const countryNameMap = new Map<string, string>();
  for (const c of countries) {
    countryNameMap.set(c.slug, c.name);
  }

  for (const rule of taxRules) {
    const countryName = countryNameMap.get(rule.countrySlug) || rule.countrySlug.replace(/-/g, ' ');
    const hasCountryInName = rule.name.toLowerCase().includes(countryName.toLowerCase());
    const displayTitle = hasCountryInName ? rule.name : `${countryName} ${rule.name}`;

    items.push({
      id: `calc-${rule.id}`,
      title: displayTitle,
      category: "Calculator",
      description: rule.description,
      url: `/countries/${rule.countrySlug}/${rule.categorySlug}/${rule.calculatorSlug}/`,
      keywords: [
        rule.countrySlug,
        countryName.toLowerCase(),
        rule.categorySlug,
        rule.calculatorSlug,
        rule.name.toLowerCase(),
        displayTitle.toLowerCase(),
        `${rule.name.toLowerCase()} ${countryName.toLowerCase()}`,
        `${rule.name.toLowerCase()} for ${countryName.toLowerCase()}`,
      ],
    });
  }

  items.push({
    id: "calc-dave-ramsey-retirement",
    title: "Dave Ramsey Retirement Calculator",
    category: "Calculator",
    description: "Calculate your retirement nest egg using Dave Ramsey's 15% rule (Baby Step 4), compound interest projections, and safe withdrawal rates.",
    url: "/dave-ramsey-retirement-calculator/",
    keywords: ["dave ramsey", "retirement", "compound interest", "15% rule", "nest egg", "money guy", "investment chart", "401k", "roth ira"],
  });

  for (const bt of businessTools) {
    items.push({
      id: `biz-${bt.slug}`,
      title: `biz.${bt.slug}.name`,
      category: "Calculator",
      description: `biz.${bt.slug}.desc`,
      url: `/tools/${bt.slug}/`,
      keywords: [bt.slug, bt.name.toLowerCase(), bt.category, ...bt.slug.split("-")],
    });
  }

  for (const country of countries) {
    items.push({
      id: `country-${country.slug}`,
      title: country.name,
      category: "Country",
      description: country.overview,
      url: `/countries/${country.slug}/`,
      keywords: [country.slug, country.name.toLowerCase()],
    });
  }

  for (const guide of guides) {
    items.push({
      id: `guide-${guide.id}`,
      title: guide.data.title,
      category: "Guide",
      description: guide.data.description,
      url: `/knowledge/${guide.id}/`,
      keywords: [guide.data.title.toLowerCase(), guide.data.category.toLowerCase(), guide.id],
    });
  }

  for (const term of glossary) {
    items.push({
      id: `glossary-${term.id}`,
      title: term.data.term,
      category: "Glossary",
      description: term.data.definition,
      url: `/knowledge/glossary/${term.id}/`,
      keywords: [term.data.term.toLowerCase(), term.data.category.toLowerCase(), term.id],
    });
  }

  return items;
}

export function searchItems(items: SearchItem[], query: string): SearchItem[] {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const q = query.toLowerCase().trim();
  const qTerms = q.split(/\s+/).filter(Boolean);

  const scored = items.map((item) => {
    const titleLower = item.title.toLowerCase();
    const descLower = item.description.toLowerCase();
    const keywordsLower = (item.keywords || []).join(" ").toLowerCase();

    // Check full phrase match first
    if (titleLower === q) return { item, score: 0 };
    if (titleLower.startsWith(q)) return { item, score: 1 };
    if (titleLower.includes(q)) return { item, score: 2 };

    let allTermsMatch = true;
    let totalScore = 0;

    for (const term of qTerms) {
      if (titleLower.includes(term)) {
        totalScore += 2;
      } else if (keywordsLower.includes(term)) {
        totalScore += 4;
      } else if (descLower.includes(term)) {
        totalScore += 6;
      } else {
        allTermsMatch = false;
        totalScore += 20;
      }
    }

    if (!allTermsMatch) {
      return { item, score: Infinity };
    }

    return { item, score: totalScore };
  });

  return scored
    .filter((s) => s.score < Infinity)
    .sort((a, b) => a.score - b.score)
    .slice(0, 20)
    .map((s) => s.item);
}
