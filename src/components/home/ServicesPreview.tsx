import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/Photo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SectionHeading, ViewAllLink } from "@/components/home/SectionHeading";
import { Button } from "@/components/ui/button";
import { lowestPrice, serviceGroups } from "@/data/services";
import { formatPkr, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function ServicesPreview() {
  return (
    <section id="services" className="bg-sand">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Services" title="What we do" />
          <ViewAllLink to="/services">View all services</ViewAllLink>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {serviceGroups.map((group, i) => {
            const from = lowestPrice(group);
            return (
              <li key={group.title} className={cn(i % 2 === 1 && "mt-8 lg:mt-12")}>
                <a
                  href={whatsappLink(
                    `Assalam o Alaikum, I would like to know the prices for ${group.title} services at ZB Beauty Studio.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${group.title}: ask about prices on WhatsApp`}
                  className="group block rounded-md focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <span className="relative block">
                    <Photo
                      src={group.image.src}
                      alt={group.image.alt}
                      width={group.image.width}
                      height={group.image.height}
                      className="aspect-[3/4] rounded-md"
                      imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-espresso transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                  <h3 className="mt-4 text-xl sm:text-2xl">{group.title}</h3>
                  <p className="mt-1 text-sm text-primary">
                    {from === null ? "Ask on WhatsApp" : `From ${formatPkr(from)}`}
                  </p>
                </a>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-full border border-espresso/20 px-2.5 py-1 text-xs text-foreground/80"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-col items-start gap-4 border-t border-espresso/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-foreground/80">Tap a service to ask its price.</p>
          <Button asChild className="h-12 px-6 text-base">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Book on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
