import { createFileRoute } from "@tanstack/react-router";
import { Catalog } from "@/components/site/Catalog";
import { PageHero } from "@/components/site/ui";
import { img } from "@/lib/data";

type S = { q?: string; category?: string };
export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): S => ({
    ...(typeof s["q"] === "string" ? { q: s["q"] } : {}),
    ...(typeof s["category"] === "string" ? { category: s["category"] } : {}),
  }),
  head: () => ({ meta: [{ title: "Shop All | Vastrakala" }, { name: "description", content: "Shop All at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Shop All | Vastrakala" }, { property: "og:description", content: "Shop All at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Shop,
});
function Shop() {
  const s = Route.useSearch();
  return (<><PageHero eyebrow="The Collection" title="Shop All" image={img("p12")} /><Catalog key={JSON.stringify(s)} init={s} /></>);
}
