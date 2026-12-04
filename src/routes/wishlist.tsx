import { createFileRoute } from "@tanstack/react-router";
import { Empty } from "@/components/site/ui";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist | Vastrakala" }, { name: "description", content: "Wishlist at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Wishlist | Vastrakala" }, { property: "og:description", content: "Wishlist at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Empty title="Wishlist" text="This page is coming in the next build step." />,
});
