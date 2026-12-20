import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage, placeholderHead } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/gallery")({
  head: () => placeholderHead("Gallery"),
  component: () => <PlaceholderPage title="Gallery" />,
});
