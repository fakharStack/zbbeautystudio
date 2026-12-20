import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage, placeholderHead } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/services")({
  head: () => placeholderHead("Services"),
  component: () => <PlaceholderPage title="Services" />,
});
