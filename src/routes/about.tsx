import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage, placeholderHead } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/about")({
  head: () => placeholderHead("About"),
  component: () => <PlaceholderPage title="About" />,
});
