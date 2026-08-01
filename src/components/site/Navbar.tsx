import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SALON } from "@/lib/site-data";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-soft border-b" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-20 lg:px-8">
        <a href="#home" className="group flex items-center gap-2.5" aria-label="B Bounce home">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/60 bg-accent/10">
            <span className="font-display text-lg leading-none text-accent">B</span>
          </span>
          <span
            className={`font-display text-lg tracking-wide sm:text-xl ${scrolled ? "" : "text-on-hero"}`}
          >
            B<span className="gold-text">Bounce</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors ${
                  scrolled
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-on-hero/75 hover:text-on-hero"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>


        <div className="flex items-center gap-2">
          <ThemeToggle
            className={`hidden sm:grid ${scrolled ? "" : "border-on-hero/25 text-on-hero"}`}
          />
          <a
            href={`tel:${SALON.phoneDial}`}
            aria-label="Call the salon"
            className={`grid h-10 w-10 place-items-center rounded-full border transition-colors hover:border-accent hover:text-accent lg:hidden ${
              scrolled ? "border-border/70" : "border-on-hero/25 text-on-hero"
            }`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href="#book"
            className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-gold transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            Book Appointment
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={`grid h-10 w-10 place-items-center rounded-full border xl:hidden ${
              scrolled ? "border-border/70" : "border-on-hero/25 text-on-hero"
            }`}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>

      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl xl:hidden"
          >
            <div className="flex h-16 items-center justify-between px-5 sm:h-20">
              <span className="font-display text-lg">
                B<span className="gold-text">Bounce</span>
              </span>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border/70"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <ul className="mt-4 px-6">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="border-b border-border/60"
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display block py-4 text-2xl"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-6 py-8">
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-accent py-3.5 text-center font-medium text-accent-foreground"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
