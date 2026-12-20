import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Monogram } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";

/** Shared body for pages that are not built yet. */
export function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="bg-background">
      <section className="mx-auto flex min-h-[70vh] max-w-6xl items-center px-5 py-20">
        <div className="relative mx-auto w-full max-w-xl rounded-md border border-border bg-card px-6 py-14 text-center sm:px-12">
          <span className="pointer-events-none absolute inset-2 rounded-[3px] border border-gold/40" />
          <Monogram className="mx-auto h-14 w-14" />
          <p className="eyebrow mt-8">ZB Beauty Studio</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">{title}</h1>
          <span className="mx-auto mt-6 block h-px w-16 bg-gold" />
          <p className="mt-6 text-lg text-foreground/85">
            This page has not been created yet because the owner has not ordered it.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Until then, everything you need is on the home page, or you can message the studio
            directly.
          </p>
          <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild className="h-12 px-6 text-base">
              <Link to="/">
                <ArrowLeft />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6 text-base">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Ask on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

/** head() for a placeholder page: named, but kept out of search results for now. */
export function placeholderHead(title: string) {
  const fullTitle = `${title} | ZB Beauty Studio`;
  const description = `${title} at ZB Beauty Studio, Narowal. This page is coming soon.`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
