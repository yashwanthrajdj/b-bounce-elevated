import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[90] grid place-items-center bg-ink"
        >
          <div className="text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-3xl text-white"
            >
              B<span className="gold-text">Bounce</span>
            </motion.p>
            <div className="mx-auto mt-5 h-px w-40 overflow-hidden bg-white/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
                className="h-full w-full bg-[color:var(--gold)]"
              />
            </div>
            <p className="mt-4 text-[0.65rem] uppercase tracking-[0.32em] text-white/40">
              Unisex Salon • Malur
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
