import { Clock, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { OpenStatus } from "@/components/OpenStatus";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SectionHeading, ViewAllLink } from "@/components/home/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { business, fullAddress } from "@/data/business";
import { allServiceNames } from "@/data/services";
import { buildBookingMessage, whatsappLink } from "@/lib/whatsapp";

export function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [when, setWhen] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = whatsappLink(buildBookingMessage({ name, phone, service, when }));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Contact" title="Come and see us">
            <p>The quickest way to reach us is WhatsApp. You can also call or just walk in.</p>
          </SectionHeading>

          <dl className="mt-9 space-y-6">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <MapPin className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">Address</dt>
                <dd>
                  <a
                    href={business.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    {fullAddress}
                  </a>
                </dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <Phone className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">Phone / WhatsApp</dt>
                <dd>
                  <a
                    href={`tel:${business.phoneTel}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {business.phoneIntl}
                  </a>
                </dd>
                <dd className="mt-1">
                  <a
                    href={`mailto:${business.email}`}
                    className="break-all underline-offset-4 hover:underline"
                  >
                    {business.email}
                  </a>
                </dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <Clock className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">Opening hours</dt>
                <dd>
                  {business.hours.label}, {business.hours.display}
                </dd>
                <dd className="mt-1">
                  <OpenStatus />
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-9 overflow-hidden rounded-md border border-border">
            <iframe
              title="Map showing ZB Beauty Studio on Chan Peer Road, Narowal"
              src={business.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-64 w-full border-0"
            />
          </div>
          <div className="mt-6">
            <ViewAllLink to="/contact">View contact page</ViewAllLink>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="self-start rounded-md border border-border bg-card p-6 sm:p-9 lg:sticky lg:top-28"
        >
          <h3 className="text-3xl">Book an appointment</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Fill this in and we will open WhatsApp with your message ready to send.
          </p>

          <div className="mt-7 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="booking-name">Your name</Label>
              <Input
                id="booking-name"
                className="h-12 bg-background text-base"
                autoComplete="name"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="booking-phone">Phone number</Label>
              <Input
                id="booking-phone"
                type="tel"
                inputMode="tel"
                className="h-12 bg-background text-base"
                autoComplete="tel"
                placeholder="03xx xxxxxxx"
                required
                maxLength={20}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="booking-service">Service</Label>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger id="booking-service" className="h-12 bg-background text-base">
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {allServiceNames.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                  <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="booking-when">Preferred day and time</Label>
              <Input
                id="booking-when"
                className="h-12 bg-background text-base"
                placeholder="e.g. Saturday, 2:00 PM"
                maxLength={60}
                value={when}
                onChange={(e) => setWhen(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                We are open every day, {business.hours.display}.
              </p>
            </div>
          </div>

          <Button type="submit" className="mt-7 h-13 w-full text-base">
            <WhatsAppIcon />
            Send on WhatsApp
          </Button>
        </form>
      </div>
    </section>
  );
}
