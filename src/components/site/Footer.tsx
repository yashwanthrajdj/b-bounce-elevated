import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { NAV_LINKS, SALON, SERVICES } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-ink pb-24 pt-16 text-white/70 lg:pb-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/60 bg-accent/10">
              <span className="font-display text-lg leading-none text-accent">B</span>
            </span>
            <span className="font-display text-xl text-white">
              B<span className="gold-text">Bounce</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Premium unisex hair, beauty and grooming studio in Malur, Karnataka.
          </p>
          <div className="mt-5 flex gap-2">
            {[
              { Icon: Instagram, href: SALON.instagram, label: "Instagram" },
              { Icon: Facebook, href: SALON.facebook, label: "Facebook" },
              { Icon: MessageCircle, href: `https://wa.me/${SALON.whatsapp}`, label: "WhatsApp" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-colors hover:border-accent hover:text-accent"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-display text-base text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-base text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.slice(0, 7).map((s) => (
              <li key={s.name}>
                <a href="#services" className="transition-colors hover:text-accent">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-white">Contact & Location</h3>
          <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed">
            {SALON.address.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
          <a href={`tel:${SALON.phoneDial}`} className="mt-3 block text-sm hover:text-accent">
            {SALON.phone}
          </a>
          <p className="mt-1 text-sm">{SALON.hours}</p>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-5 lg:px-8">
        <div className="gold-rule" />
        <p className="pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} {SALON.name}, Malur. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
