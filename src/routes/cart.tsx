import { createFileRoute } from "@tanstack/react-router";
import { Empty } from "@/components/site/ui";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Bag | Vastrakala" }, { name: "description", content: "Your Bag at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Your Bag | Vastrakala" }, { property: "og:description", content: "Your Bag at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Empty title="Your Bag" text="This page is coming in the next build step." />,
});
