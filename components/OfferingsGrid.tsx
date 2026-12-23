"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OfferingCard } from "@/components/Cards";
import { offerings, type OfferingCategory } from "@/data/siteData";

const filters: ("All" | OfferingCategory)[] = ["All", "Products", "Services"];

export default function OfferingsGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = offerings.filter(({ category }) => active === "All" || category === active);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-3" role="group" aria-label="Filter by category">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
            className={`btn cursor-pointer py-3 ${
              active === filter
                ? "bg-brand text-white"
                : "text-muted ring-1 ring-line ring-inset hover:text-steel hover:ring-steel"
            }`}
          >
            {filter}
          </button>
        ))}
        <p className="text-muted sm:ml-auto" aria-live="polite">
          Showing {visible.length} of {offerings.length}
        </p>
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((offering) => (
            <motion.li
              key={offering.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <OfferingCard {...offering} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
