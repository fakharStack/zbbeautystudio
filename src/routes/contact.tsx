import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage, placeholderHead } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/contact")({
  head: () => placeholderHead("Contact"),
  component: () => <PlaceholderPage title="Contact" />,
});
