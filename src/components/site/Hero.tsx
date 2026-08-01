import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, Star, Users, Scissors, Clock } from "lucide-react";
import heroSalon from "@/assets/hero-salon.jpg";
import { SALON } from "@/lib/site-data";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1400, 1);
          setValue(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  const display = Number.isInteger(to) ? Math.round(value) : value.toFixed(1);
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

const words = ["Transform", "Your", "Style"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative overflow-hidden bg-ink lg:min-h-[100svh]">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroSalon}
          alt="Luxury interior of B Bounce Unisex Salon in Malur"
          width={1920}
          height={1200}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="relative mx-auto flex min-h-[84svh] max-w-7xl flex-col justify-center px-5 pt-28 pb-8 lg:min-h-[100svh] lg:px-8 lg:pb-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-[0.7rem] font-medium uppercase tracking-[0.36em] text-[color:var(--gold)]"
        >
          Unisex Hair • Beauty • Grooming — Malur
        </motion.p>

        <h1 className="font-display mt-6 max-w-3xl text-[2.6rem] leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          <span className="block overflow-hidden">
            {words.map((w, i) => (
              <motion.span
                key={w}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.25 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block pr-3"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="gold-text inline-block italic"
            >
              with Confidence
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-7 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base"
        >
          Professional hair, beauty & grooming services for men and women in Malur — delivered in a
          calm, gold-lit studio by stylists who genuinely care.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#book"
            className="group relative overflow-hidden rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground shadow-gold transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="relative z-10">Book Appointment</span>
            <span className="absolute inset-y-0 -left-1/3 w-1/3 bg-white/40 blur-md transition-transform duration-700 group-hover:translate-x-[320%]" />
          </a>
          <a
            href={`tel:${SALON.phoneDial}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </motion.div>
      </motion.div>

      <div className="relative z-10 px-5 pb-14 lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-8 lg:pb-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            {
              icon: Star,
              value: <CountUp to={SALON.rating} />,
              label: "Google Rating",
            },
            {
              icon: Users,
              value: <CountUp to={SALON.clients} suffix="+" />,
              label: "Happy Clients",
            },
            { icon: Scissors, value: "Expert", label: "Professional Stylists" },
            { icon: Clock, value: "Daily", label: "9 AM – 9 PM" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1 + i * 0.12 }}
              className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl sm:p-5"
            >
              <stat.icon className="h-4 w-4 text-[color:var(--gold)]" />
              <p className="font-display mt-3 text-xl text-white sm:text-2xl">{stat.value}</p>
              <p className="mt-1 text-[0.7rem] uppercase tracking-[0.14em] text-white/60">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
