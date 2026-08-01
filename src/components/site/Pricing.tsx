import { Check, Crown } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { PRICING } from "@/lib/site-data";

export function Pricing() {
  return (
    <section id="pricing" className="bg-secondary/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Transparent rates,"
          highlight="no surprises"
          subtitle="Final pricing depends on hair length and product choice — we always confirm before we begin."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRICING.map((plan, i) => (
            <Reveal key={plan.name} delay={(i % 3) * 0.08}>
              <article
                className={`lift relative flex h-full flex-col overflow-hidden rounded-3xl p-8 ${
                  plan.featured
                    ? "border border-accent/50 bg-ink text-white shadow-gold"
                    : "premium-card"
                }`}
              >
                {plan.featured && (
                  <span className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-accent-foreground">
                    <Crown className="h-3 w-3" /> Popular
                  </span>
                )}
                <h3 className={`font-display text-xl ${plan.featured ? "text-white" : ""}`}>
                  {plan.name}
                </h3>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className="font-display gold-text text-4xl">₹{plan.price}</span>
                  <span
                    className={`text-xs uppercase tracking-wider ${plan.featured ? "text-white/60" : "text-muted-foreground"}`}
                  >
                    {plan.unit}
                  </span>
                </p>
                <ul className="mt-7 flex-1 space-y-3">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span className={plan.featured ? "text-white/80" : "text-muted-foreground"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#book"
                  className={`mt-8 rounded-full py-3 text-center text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5 ${
                    plan.featured
                      ? "bg-accent text-accent-foreground"
                      : "bg-primary text-primary-foreground"
                  }`}
                >
                  Book Now
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
