import { createFileRoute } from "@tanstack/react-router";
import { Empty } from "@/components/site/ui";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us | Vastrakala" }, { name: "description", content: "About Us at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "About Us | Vastrakala" }, { property: "og:description", content: "About Us at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Empty title="About Us" text="This page is coming in the next build step." />,
});
