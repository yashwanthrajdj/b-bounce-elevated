import * as Icons from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { SERVICES } from "@/lib/site-data";

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="A full menu of"
          highlight="hair & beauty care"
          subtitle="From a quick beard line-up to a complete bridal look — every service uses salon-grade products and a stylist who specialises in it."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon]!;
            return (
              <Reveal key={service.name} delay={(i % 3) * 0.08}>
                <article className="premium-card lift group flex h-full flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground transition-colors duration-500 group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      from ₹{service.from}
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-xl">{service.name}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.desc}
                  </p>
                  <a
                    href="#book"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-accent"
                  >
                    Book this
                    <Icons.ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
