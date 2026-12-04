import { createFileRoute } from "@tanstack/react-router";
import { Empty } from "@/components/site/ui";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Admin Dashboard | Vastrakala" }, { name: "description", content: "Admin Dashboard at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Admin Dashboard | Vastrakala" }, { property: "og:description", content: "Admin Dashboard at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => <Empty title="Admin Dashboard" text="This page is coming in the next build step." />,
});
