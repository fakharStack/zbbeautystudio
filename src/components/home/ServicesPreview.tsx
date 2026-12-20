import { Reveal } from "@/components/Reveal";
import { SectionHeading, ViewAllLink } from "@/components/home/SectionHeading";
import { serviceGroups } from "@/data/services";
import { formatPkr, whatsappLink } from "@/lib/whatsapp";

export function ServicesPreview() {
  return (
    <section id="services" className="bg-sand">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-[0.8fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="Services" title="What we do">
            <p>
              Tell us what you have in mind and we will guide you from there. The full price list
              is being finalised, so for now just ask and we will reply with the price.
            </p>
          </SectionHeading>
          <div className="mt-8">
            <ViewAllLink to="/services">View all services</ViewAllLink>
          </div>
        </div>

        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {serviceGroups.map((group, i) => (
            <Reveal key={group.title} className={i % 2 === 1 ? "sm:mt-12" : ""}>
              <h3 className="text-2xl">{group.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{group.note}</p>
              <ul className="mt-5 border-t border-espresso/20">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 border-b border-espresso/15 py-3"
                  >
                    <span className="min-w-0">{item.name}</span>
                    {item.price === null ? (
                      <a
                        href={whatsappLink(
                          `Assalam o Alaikum, I would like to know the price for ${item.name} at ZB Beauty Studio.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask the price of ${item.name} on WhatsApp`}
                        className="shrink-0 text-sm text-primary underline-offset-4 hover:underline"
                      >
                        Ask on WhatsApp
                      </a>
                    ) : (
                      <span className="shrink-0 text-sm font-medium">{formatPkr(item.price)}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
