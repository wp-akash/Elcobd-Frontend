"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import BrandIcon from "@/components/BrandIcon";
import { contact } from "@/data/siteData";
import { useScrolledPast } from "@/lib/useScrolledPast";

/** WhatsApp chat button (left) and back-to-top button (right), fixed on every page. */
export default function FloatingActions() {
  const showBackToTop = useScrolledPast(500);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="fixed bottom-5 left-5 z-30 grid size-12 place-items-center rounded-full bg-[#25d366] text-white shadow-panel transition-transform duration-200 hover:scale-110"
      >
        <BrandIcon name="whatsapp" className="size-7" />
      </a>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed right-5 bottom-5 z-30 grid size-12 cursor-pointer place-items-center bg-brand text-white shadow-panel ring-1 ring-white/25 ring-inset hover:brightness-120"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
