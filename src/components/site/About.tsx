import { Target, Eye, Check } from "lucide-react";
import { motion } from "framer-motion";
import aboutSalon from "@/assets/about-salon.jpg";
import { Reveal } from "./Reveal";

const points = [
  "Professional, continuously trained team",
  "Experienced stylists for men & women",
  "Premium, salon-grade products only",
  "Customer satisfaction above everything",
];

export function About() {
  return (
    <section id="about" className="bg-secondary/60 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-border/70"
        >
          <img
            src={aboutSalon}
            alt="Stylists at work inside B Bounce Unisex Salon"
            loading="lazy"
            width={1200}
            height={1408}
            className="h-full w-full object-cover"
          />
          <div className="glass absolute bottom-5 left-5 right-5 rounded-2xl p-5">
            <p className="font-display text-2xl">
              <span className="gold-text">Since day one</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Serving Malur with honest advice and world-class technique.
            </p>
          </div>
        </motion.div>

        <div>
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-accent">About Us</p>
            <h2 className="font-display mt-4 text-3xl leading-tight sm:text-4xl md:text-5xl">
              About <span className="gold-text italic">B Bounce</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              B Bounce Unisex Salon is a modern hair and beauty studio in Adarsh Nagar, Malur. We
              built it for people who want big-city technique with small-town warmth — a place where
              you're greeted by name, never rushed, and never upsold.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-3.5">
            {points.map((p, i) => (
              <Reveal key={p} delay={i * 0.07}>
                <li className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15">
                    <Check className="h-3 w-3 text-accent" />
                  </span>
                  {p}
                </li>
              </Reveal>
            ))}
          </ul>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <Reveal>
              <div className="premium-card lift h-full p-6">
                <Target className="h-5 w-5 text-accent" />
                <h3 className="font-display mt-4 text-lg">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  To make premium grooming accessible in Malur — with hygiene, honesty and skill in
                  every appointment.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="premium-card lift h-full p-6">
                <Eye className="h-5 w-5 text-accent" />
                <h3 className="font-display mt-4 text-lg">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  To be Karnataka's most-loved neighbourhood unisex salon brand, one happy client at
                  a time.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
