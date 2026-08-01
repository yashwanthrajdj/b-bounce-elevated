import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";
import { GALLERY } from "@/lib/site-data";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((v) => ((v ?? 0) + 1) % GALLERY.length);
      if (e.key === "ArrowLeft")
        setActive((v) => ((v ?? 0) - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="gallery" className="bg-secondary/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Our work &"
          highlight="our space"
          subtitle="A look inside the studio and a few transformations we're proud of."
        />

        <div className="mt-14 hidden gap-4 sm:block sm:columns-2 lg:columns-3">
          {GALLERY.map((item, i) => (
            <Reveal key={item.label} delay={(i % 3) * 0.06} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group relative block w-full overflow-hidden rounded-3xl border border-border/70"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-5 left-5 translate-y-3 text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.label}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Mobile swipe rail */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:hidden">
          {GALLERY.map((item, i) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActive(i)}
              className="relative w-[78%] shrink-0 snap-center overflow-hidden rounded-3xl border border-border/70"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-left text-sm font-medium text-white">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              aria-label="Close preview"
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
              onClick={() => setActive(null)}
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Previous image"
              className="absolute left-3 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white sm:left-8"
              onClick={(e) => {
                e.stopPropagation();
                setActive((v) => ((v ?? 0) - 1 + GALLERY.length) % GALLERY.length);
              }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              className="absolute right-3 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white sm:right-8"
              onClick={(e) => {
                e.stopPropagation();
                setActive((v) => ((v ?? 0) + 1) % GALLERY.length);
              }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.img
              key={active}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              src={GALLERY[active]!.src}
              alt={GALLERY[active]!.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] w-auto rounded-2xl object-contain"
            />
            <p className="absolute bottom-6 text-sm text-white/70">{GALLERY[active]!.label}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
