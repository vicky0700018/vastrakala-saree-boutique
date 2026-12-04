import { createFileRoute } from "@tanstack/react-router";
import { Empty } from "@/components/site/ui";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout | Vastrakala" }, { name: "description", content: "Checkout at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Checkout | Vastrakala" }, { property: "og:description", content: "Checkout at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Empty title="Checkout" text="This page is coming in the next build step." />,
});
