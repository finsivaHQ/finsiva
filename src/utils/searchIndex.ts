import { getCollection } from "astro:content";
import { buildSearchItems } from "./search";
import { taxRules } from "../config/taxRules";
import { countries } from "../countries/index";
import { type UiLocale } from "../i18n/ui";
import { useTranslatedPath, useTranslations } from "../i18n/utils";

export async function getLocalizedSearchItems(lang: UiLocale) {
  const guides = await getCollection("guides");
  const glossaryItems = await getCollection("glossary");

  const t = useTranslations(lang);
  const translatePath = useTranslatedPath(lang);

  const rawSearchItems = buildSearchItems(
    taxRules,
    countries.map((c) => ({ slug: c.slug, name: c.name, overview: c.overview })),
    guides.map((g) => ({
      id: g.id,
      data: { title: g.data.title, description: g.data.description, category: g.data.category },
    })),
    glossaryItems.map((g) => ({
      id: g.id,
      data: { term: g.data.term, definition: g.data.definition, category: g.data.category },
    }))
  );

  return rawSearchItems.map((item) => ({
    ...item,
    url: translatePath(item.url),
    title: t(item.title) || item.title,
    description: t(item.description) || item.description,
  }));
}
