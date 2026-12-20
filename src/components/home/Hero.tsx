import { Phone, Star } from "lucide-react";
import heroPhoto from "@/assets/hero-bridal-makeup.jpg.asset.json";
import { Photo } from "@/components/Photo";
import { OpenStatus } from "@/components/OpenStatus";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { business } from "@/data/business";
import { whatsappLink } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:pb-24 md:pt-16">
        <div>
          <p className="eyebrow">Beauty salon & makeover studio · Narowal</p>
          <h1 className="mt-5 text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">
            Your look, done with care, <em className="text-primary">right here in Narowal</em>
          </h1>
          <p className="mt-6 max-w-md text-lg text-foreground/80">
            Hair, makeup, bridal and skin care at New Aziz Market, Chan Peer Road. Message us and
            we will find a time that suits you.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-13 px-7 text-base">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Book on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-13 border-espresso/40 bg-transparent px-7 text-base"
            >
              <a href={`tel:${business.phoneTel}`}>
                <Phone />
                Call Now
              </a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <OpenStatus className="text-foreground" />
            <span>
              {business.hours.label}, {business.hours.display}
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-5 bottom-10 left-10 rounded-md bg-sand md:-right-8 md:-top-8"
          />
          <Photo
            src={heroPhoto.url}
            alt="Makeup artist applying lip colour to a bride with a fine brush"
            width={1400}
            height={2099}
            priority
            className="relative aspect-[4/5] w-full rounded-md"
            imgClassName="object-[50%_30%]"
          />
          <a
            href={business.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Rated ${business.googleRating} out of 5 on Google. Open the Google Maps listing.`}
            className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-md border border-border bg-card px-5 py-4 shadow-sm transition-colors hover:border-gold md:-left-8"
          >
            <span className="font-serif text-4xl leading-none">{business.googleRating}</span>
            <span className="flex flex-col gap-1">
              <span className="flex items-center gap-1 text-gold">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                  out of 5
                </span>
              </span>
              <span className="text-sm text-muted-foreground">Rated on Google</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
