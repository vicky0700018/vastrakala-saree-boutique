import { createFileRoute } from "@tanstack/react-router";
import { Catalog } from "@/components/site/Catalog";
import { PageHero } from "@/components/site/ui";
import { img, type Product } from "@/lib/data";

const scope = (p: Product) => p.newArrival;
export const Route = createFileRoute("/new-arrivals")({
  head: () => ({ meta: [{ title: "New Arrivals | Vastrakala" }, { name: "description", content: "New Arrivals at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "New Arrivals | Vastrakala" }, { property: "og:description", content: "New Arrivals at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (<><PageHero eyebrow="Vastrakala" title="New Arrivals" image={img("p24")} /><Catalog scope={scope} /></>),
});
