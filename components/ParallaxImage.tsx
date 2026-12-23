"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

type ParallaxImageProps = { src: string; alt: string; sizes: string; className?: string };

/** Photo that drifts gently inside its frame while the page scrolls. */
export default function ParallaxImage({ src, alt, sizes, className = "" }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-3xl bg-line ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[10%]">
        <Image src={src} alt={alt} fill quality={85} sizes={sizes} className="object-cover" />
      </motion.div>
    </div>
  );
}
