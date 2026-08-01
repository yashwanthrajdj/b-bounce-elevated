import * as Icons from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { WHY_US } from "@/lib/site-data";

export function WhyUs() {
  return (
    <section className="bg-secondary/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Details that make it"
          highlight="feel premium"
          subtitle="Everything at B Bounce is designed around one idea — you should leave feeling better than you imagined."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((item, i) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[item.icon]!;
            return (
              <Reveal key={item.title} delay={i * 0.07}>
                <article className="premium-card lift group h-full p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-accent/40 bg-accent/10 text-accent transition-transform duration-500 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-6 text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
