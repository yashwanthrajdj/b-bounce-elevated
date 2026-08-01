import { MapPin, Phone, Navigation, Clock, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { MAP_QUERY, SALON } from "@/lib/site-data";

export function LocationContact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Visit Us"
          title="Find us in"
          highlight="Adarsh Nagar, Malur"
          subtitle="Right above Poorvika Mobiles, opposite Honda Stadium — easy parking on the street."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="overflow-hidden rounded-3xl border border-border/70 shadow-soft">
              <iframe
                title="Map to B Bounce Unisex Salon, Malur"
                src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full sm:h-[460px]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="premium-card flex h-full flex-col gap-6 p-7 sm:p-8">
              <div>
                <MapPin className="h-5 w-5 text-accent" />
                <h3 className="font-display mt-4 text-xl">Our Address</h3>
                <address className="mt-2 space-y-0.5 text-sm not-italic leading-relaxed text-muted-foreground">
                  {SALON.address.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
              </div>

              <div className="gold-rule" />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Phone className="h-4 w-4 text-accent" />
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Phone
                  </p>
                  <a href={`tel:${SALON.phoneDial}`} className="text-sm font-medium">
                    {SALON.phone}
                  </a>
                </div>
                <div>
                  <Clock className="h-4 w-4 text-accent" />
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Business Hours
                  </p>
                  <p className="text-sm font-medium">9 AM – 9 PM</p>
                  <p className="text-xs text-muted-foreground">Open daily</p>
                </div>
              </div>

              <div className="mt-auto grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${SALON.phoneDial}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4" /> Call Now
                </a>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/60 py-3 text-sm font-medium text-accent transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Navigation className="h-4 w-4" /> Directions
                </a>
              </div>

              <div className="flex items-center gap-2">
                {[
                  { Icon: Instagram, href: SALON.instagram, label: "Instagram" },
                  { Icon: Facebook, href: SALON.facebook, label: "Facebook" },
                  {
                    Icon: MessageCircle,
                    href: `https://wa.me/${SALON.whatsapp}`,
                    label: "WhatsApp",
                  },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border/70 transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
