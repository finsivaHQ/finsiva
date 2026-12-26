import type { APIRoute } from "astro";
import { languages, normalizeLocale, ui, type UiLocale } from "../../i18n/ui";

export function getStaticPaths() {
  return (Object.keys(languages) as UiLocale[]).map((lang) => ({
    params: { lang },
  }));
}

export const GET: APIRoute = ({ params }) => {
  const lang = normalizeLocale(params.lang);
  const dict = ui[lang] || ui.en;
  return new Response(JSON.stringify(dict), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
