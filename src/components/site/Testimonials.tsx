import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./Reveal";
import { TESTIMONIALS } from "@/lib/site-data";

const PER_VIEW = 3;

export function Testimonials() {
  const [page, setPage] = useState(0);
  const pages = Math.ceil(TESTIMONIALS.length / PER_VIEW);
  const slice = TESTIMONIALS.slice(page * PER_VIEW, page * PER_VIEW + PER_VIEW);

  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Reviews"
          title="Loved by clients"
          highlight="across Malur"
          subtitle="4.5 stars and 147+ happy clients — here's what a few of them said."
        />

        {/* Desktop slider */}
        <div className="mt-14 hidden sm:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.45 }}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {slice.map((t) => (
                <ReviewCard key={t.name} {...t} />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => setPage((p) => (p - 1 + pages) % pages)}
              className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Reviews page ${i + 1}`}
                onClick={() => setPage(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === page ? "w-8 bg-accent" : "w-3 bg-border"
                }`}
              />
            ))}
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => setPage((p) => (p + 1) % pages)}
              className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile swipe */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:hidden">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="w-[85%] shrink-0 snap-center">
              <ReviewCard {...t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  name,
  initial,
  rating,
  text,
}: {
  name: string;
  initial: string;
  rating: number;
  text: string;
}) {
  return (
    <article className="premium-card lift flex h-full flex-col p-7">
      <Quote className="h-6 w-6 text-accent/60" />
      <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">“{text}”</p>
      <div className="mt-6 flex items-center gap-3 border-t border-border/70 pt-5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/15 font-medium text-accent">
          {initial}
        </span>
        <div>
          <p className="text-sm font-medium">{name}</p>
          <div className="mt-0.5 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${i < rating ? "fill-accent text-accent" : "text-border"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
