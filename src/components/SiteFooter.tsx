import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { business, fullAddress } from "@/data/business";
import { navItems } from "@/components/SiteHeader";
import { whatsappLink } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs text-sm text-ivory/75">
            A beauty salon and makeover studio in Narowal. Hair, makeup, skin care and a small range
            of skincare products.
          </p>
        </div>

        <div className="text-sm">
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-gold">
            Visit
          </h2>
          <address className="mt-4 space-y-2 not-italic text-ivory/85">
            <p>{fullAddress}</p>
            <p>
              {business.hours.label}
              <br />
              {business.hours.display}
            </p>
            <p>
              <a className="underline-offset-4 hover:underline" href={`tel:${business.phoneTel}`}>
                {business.phoneIntl}
              </a>
            </p>
            <p>
              <a
                className="underline-offset-4 hover:underline"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on WhatsApp
              </a>
            </p>
            <p>
              <a
                className="break-all underline-offset-4 hover:underline"
                href={`mailto:${business.email}`}
              >
                {business.email}
              </a>
            </p>
          </address>
        </div>

        <div className="text-sm">
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-gold">
            Explore
          </h2>
          <ul className="mt-4 space-y-2 text-ivory/85">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-7 font-sans text-xs font-medium uppercase tracking-[0.18em] text-gold">
            Follow
          </h2>
          <ul className="mt-4 space-y-2 text-ivory/85">
            {business.social.map((s) => (
              <li key={s.label}>
                {s.url ? (
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    {s.label}
                  </a>
                ) : (
                  <span className="text-ivory/60">
                    {s.label} <span className="text-xs">(coming soon)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-ivory/60">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
