"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { offerings } from "@/data/siteData";

const panels = offerings.filter(({ panelImage }) => panelImage);

/**
 * Row of photo panels: the one being hovered or focused expands. On smaller
 * screens the panels stack and every caption stays visible.
 */
export default function OfferingShowcase() {
  const [active, setActive] = useState(0);

  return (
    <ul className="flex flex-col gap-3 lg:h-[34rem] lg:flex-row">
      {panels.map(({ id, title, description, panelImage }, index) => {
        const isActive = index === active;
        return (
          <li
            key={id}
            className={`h-72 min-w-0 transition-[flex-grow] duration-700 ease-smooth motion-reduce:transition-none lg:h-auto lg:basis-0 ${
              isActive ? "lg:grow-[6]" : "lg:grow"
            }`}
          >
            <Link
              href={`/products-services#${id}`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="relative isolate block h-full overflow-hidden rounded-3xl bg-navy text-white"
            >
              {panelImage && (
                <Image
                  src={panelImage}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 85vw"
                  className="-z-20 object-cover"
                />
              )}
              <span
                className={`absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/45 to-transparent transition-colors duration-500 ${
                  isActive ? "" : "lg:bg-navy/45"
                }`}
                aria-hidden="true"
              />
              <span
                className={`absolute bottom-7 left-1/2 hidden -translate-x-1/2 rotate-180 font-display text-xl font-semibold tracking-wide whitespace-nowrap uppercase transition-opacity duration-300 [writing-mode:vertical-rl] lg:block ${
                  isActive ? "opacity-0" : "opacity-100 delay-200"
                }`}
                aria-hidden="true"
              >
                {title}
              </span>
              <span
                className={`absolute bottom-0 left-0 block w-full p-6 transition-opacity duration-300 lg:w-[30rem] lg:p-8 ${
                  isActive ? "lg:delay-200" : "lg:opacity-0"
                }`}
              >
                <span className="block font-display text-2xl leading-none font-semibold uppercase lg:text-3xl">{title}</span>
                <span className="mt-2 block max-w-sm leading-relaxed text-white/85">{description}</span>
                <span className="mt-4 flex items-center gap-1.5 label">
                  View more <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
