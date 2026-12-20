import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage, placeholderHead } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/products")({
  head: () => placeholderHead("Products"),
  component: () => <PlaceholderPage title="Products" />,
});
