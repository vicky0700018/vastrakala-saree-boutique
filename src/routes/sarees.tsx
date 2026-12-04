import { createFileRoute } from "@tanstack/react-router";
import { Catalog } from "@/components/site/Catalog";
import { PageHero } from "@/components/site/ui";
import { img, type Product } from "@/lib/data";

const scope = (p: Product) => p.category.endsWith("sarees");
export const Route = createFileRoute("/sarees")({
  head: () => ({ meta: [{ title: "Sarees | Vastrakala" }, { name: "description", content: "Sarees at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Sarees | Vastrakala" }, { property: "og:description", content: "Sarees at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (<><PageHero eyebrow="Vastrakala" title="Sarees" image={img("p4")} /><Catalog scope={scope} /></>),
});
