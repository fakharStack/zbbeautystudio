import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { business } from "@/data/business";
import { whatsappLink } from "@/lib/whatsapp";

export const navItems = [
  { label: "Services", hash: "services" },
  { label: "Products", hash: "products" },
  { label: "Gallery", hash: "gallery" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  // Section chosen in the mobile menu. Scrolled to once the menu has finished closing,
  // because closing the menu would otherwise cut the scroll short.
  const pendingHash = useRef<string | null>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" aria-label="ZB Beauty Studio, home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="text-[0.95rem] text-foreground/80 underline-offset-8 transition-colors hover:text-primary hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden h-11 px-5 text-[0.95rem] sm:inline-flex">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Book on WhatsApp
            </a>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon-lg" className="h-11 w-11 lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[82vw] max-w-xs bg-background"
              onCloseAutoFocus={(event) => {
                const hash = pendingHash.current;
                pendingHash.current = null;
                if (!hash) return;
                event.preventDefault();
                document.getElementById(hash)?.scrollIntoView();
              }}
            >
              <SheetTitle className="font-serif text-2xl font-normal">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="mt-6 flex flex-col">
                {navItems.map((item) => (
                  <Link
                    key={item.hash}
                    to="/"
                    hash={item.hash}
                    onClick={() => {
                      pendingHash.current = item.hash;
                      setMenuOpen(false);
                    }}
                    className="border-b border-border py-4 font-serif text-xl"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 flex flex-col gap-3">
                <Button asChild className="h-12 text-base">
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon />
                    Book on WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-12 text-base">
                  <a href={`tel:${business.phoneTel}`}>Call {business.phoneDisplay}</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
