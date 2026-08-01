import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  Phone,
  MessageCircle,
  Home,
  Scissors,
  Images,
  CalendarCheck,
} from "lucide-react";
import { SALON } from "@/lib/site-data";

export function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-3 lg:bottom-8">
        <a
          href={`https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent("Hi B Bounce! I'd like to book an appointment.")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="grid h-12 w-12 place-items-center rounded-full bg-[oklch(0.72_0.16_150)] text-white shadow-lift transition-transform duration-300 hover:scale-110"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={`tel:${SALON.phoneDial}`}
          aria-label="Call the salon"
          className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground shadow-gold transition-transform duration-300 hover:scale-110"
        >
          <Phone className="h-5 w-5" />
        </a>
        <AnimatePresence>
          {show && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="glass grid h-12 w-12 place-items-center rounded-full shadow-soft"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky book bar / mobile bottom nav */}
      <nav
        aria-label="Mobile navigation"
        className="glass fixed inset-x-0 bottom-0 z-40 border-t lg:hidden"
      >
        <div className="grid grid-cols-4 items-center px-2 py-2">
          {[
            { label: "Home", href: "#home", Icon: Home },
            { label: "Services", href: "#services", Icon: Scissors },
            { label: "Gallery", href: "#gallery", Icon: Images },
          ].map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              className="flex flex-col items-center gap-1 py-1.5 text-[0.65rem] text-muted-foreground transition-colors hover:text-accent"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
          <a
            href="#book"
            className="flex flex-col items-center gap-1 rounded-xl bg-accent py-1.5 text-[0.65rem] font-medium text-accent-foreground"
          >
            <CalendarCheck className="h-4 w-4" />
            Book
          </a>
        </div>
      </nav>
    </>
  );
}
