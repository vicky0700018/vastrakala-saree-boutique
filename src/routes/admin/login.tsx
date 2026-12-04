import { createFileRoute } from "@tanstack/react-router";
import { Empty } from "@/components/site/ui";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login | Vastrakala" }, { name: "description", content: "Admin Login at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Admin Login | Vastrakala" }, { property: "og:description", content: "Admin Login at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Empty title="Admin Login" text="This page is coming in the next build step." />,
});
