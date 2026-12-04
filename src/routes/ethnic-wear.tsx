import { createFileRoute } from "@tanstack/react-router";
import { Catalog } from "@/components/site/Catalog";
import { PageHero } from "@/components/site/ui";
import { img, type Product } from "@/lib/data";

const scope = (p: Product) => !p.category.endsWith("sarees");
export const Route = createFileRoute("/ethnic-wear")({
  head: () => ({ meta: [{ title: "Ethnic Wear | Vastrakala" }, { name: "description", content: "Ethnic Wear at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Ethnic Wear | Vastrakala" }, { property: "og:description", content: "Ethnic Wear at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (<><PageHero eyebrow="Vastrakala" title="Ethnic Wear" image={img("p15")} /><Catalog scope={scope} /></>),
});
