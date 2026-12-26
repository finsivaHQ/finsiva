import type { APIRoute } from "astro";
import { languages, normalizeLocale, type UiLocale } from "../../i18n/ui";
import { getLocalizedSearchItems } from "../../utils/searchIndex";

export function getStaticPaths() {
  return (Object.keys(languages) as UiLocale[]).map((lang) => ({
    params: { lang },
  }));
}

export const GET: APIRoute = async ({ params }) => {
  const lang = normalizeLocale(params.lang);
  const items = await getLocalizedSearchItems(lang);
  return new Response(JSON.stringify(items), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
