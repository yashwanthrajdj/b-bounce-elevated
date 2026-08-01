import { Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { OFFERS, SALON } from "@/lib/site-data";

export function Offers() {
  return (
    <section id="offers" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="offer-gradient relative overflow-hidden rounded-[2rem] px-6 py-14 text-white sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[color:var(--gold)]/25 blur-3xl" />
            <div className="relative mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.24em] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-[color:var(--gold)]" /> Special Offers
              </p>
              <h2 className="font-display mt-6 text-4xl leading-tight sm:text-6xl">
                <span className="gold-text">Flat 20% OFF</span>
                <span className="mt-2 block text-2xl text-white/85 sm:text-3xl">
                  on your first visit
                </span>
              </h2>
              <p className="mt-5 text-sm text-white/70 sm:text-base">
                Limited-period offers running all month at our Malur studio. Mention the offer while
                booking to claim it.
              </p>
              <a
                href={`https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent("Hi B Bounce! I'd like to claim the current offer.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-block rounded-full bg-accent px-8 py-3.5 text-sm font-medium text-accent-foreground shadow-gold transition-transform duration-300 hover:-translate-y-1"
              >
                Claim Offer on WhatsApp
              </a>
            </div>

            <div className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OFFERS.map((offer, i) => (
                <Reveal key={offer.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl transition-transform duration-500 hover:-translate-y-2">
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[color:var(--gold)]">
                      {offer.tag}
                    </p>
                    <h3 className="font-display mt-3 text-lg">{offer.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{offer.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
