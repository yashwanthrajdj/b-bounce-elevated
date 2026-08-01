import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { TEAM, SALON } from "@/lib/site-data";

export function Team() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our Team"
          title="The people behind"
          highlight="your look"
          subtitle="Specialists, not generalists — each one leads the service they love most."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.08}>
              <article className="premium-card lift group flex h-full flex-col items-center p-8 text-center">
                <span className="relative grid h-28 w-28 place-items-center rounded-full border border-accent/40 bg-accent/10">
                  <span className="font-display text-4xl text-accent">{member.initial}</span>
                  <span className="absolute inset-0 rounded-full border border-accent/0 transition-all duration-500 group-hover:scale-110 group-hover:border-accent/50" />
                </span>
                <h3 className="font-display mt-6 text-lg">{member.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {member.role}
                </p>
                <div className="mt-5 flex gap-2 opacity-70 transition-opacity duration-500 group-hover:opacity-100">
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
                      aria-label={`${member.name} on ${label}`}
                      className="grid h-9 w-9 place-items-center rounded-full border border-border/70 transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
