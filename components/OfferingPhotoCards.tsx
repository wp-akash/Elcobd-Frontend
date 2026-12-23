import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { offerings } from "@/data/siteData";

const cards = offerings.filter(({ cardImage }) => cardImage);

/** Numbered photo cards for the home page. The photo zooms when a card is hovered or focused. */
export default function OfferingPhotoCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {cards.map(({ id, title, description, cardImage }, index) => (
        <li key={id}>
          <Reveal delay={(index % 3) * 0.08} className="h-full">
            <Link
              href={`/products-services#${id}`}
              className="group relative isolate flex h-full min-h-88 flex-col justify-between overflow-hidden rounded-3xl bg-navy-light p-6 text-white lg:min-h-104 lg:p-8"
            >
              {cardImage && (
                <Image
                  src={cardImage}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 130vw"
                  className="-z-20 object-cover transition-transform duration-1000 ease-smooth group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none"
                />
              )}
              <span
                className="absolute inset-0 -z-10 bg-linear-to-t from-navy from-10% via-navy/55 via-50% to-navy/25"
                aria-hidden="true"
              />
              <span className="flex items-start justify-between">
                <span className="font-display text-xl font-semibold" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="grid size-11 place-items-center ring-1 ring-white/50 transition-colors duration-300 ring-inset group-hover:bg-white group-hover:text-navy group-focus-visible:bg-white group-focus-visible:text-navy">
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </span>
              </span>
              <span>
                <span className="block font-display text-2xl leading-tight font-semibold text-balance uppercase lg:text-[1.75rem]">
                  {title}
                </span>
                <span className="mt-2 block max-w-sm leading-relaxed text-white/85">{description}</span>
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
