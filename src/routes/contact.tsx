import { createFileRoute } from "@tanstack/react-router";
import { Empty } from "@/components/site/ui";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact | Vastrakala" }, { name: "description", content: "Contact at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Contact | Vastrakala" }, { property: "og:description", content: "Contact at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Empty title="Contact" text="This page is coming in the next build step." />,
});
