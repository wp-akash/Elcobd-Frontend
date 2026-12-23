"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import type { Stat } from "@/data/siteData";

/** Counts up once when visible. The final value is in the HTML for SEO and no-JS visitors. */
export default function StatCounter({ value, suffix = "", label }: Stat) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest)}`;
      },
    });
    return () => {
      controls.stop();
      node.textContent = `${value}`;
    };
  }, [inView, reduceMotion, value]);

  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="mt-2 text-muted">{label}</dt>
      <dd className="font-display text-4xl leading-none font-bold tabular-nums lg:text-5xl">
        <span ref={ref}>{value}</span>
        {suffix}
      </dd>
    </div>
  );
}
