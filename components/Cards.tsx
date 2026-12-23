import Image from "next/image";
import { Check, Quote } from "lucide-react";
import type { Client, Feature, Offering, Testimonial } from "@/data/siteData";

export function IconBadge({ icon: Icon }: Pick<Feature, "icon">) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-white">
      <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}

export function FeatureCard({ title, description, icon }: Feature) {
  return (
    <article className="h-full rounded-2xl bg-surface p-7 lg:p-8">
      <IconBadge icon={icon} />
      <h3 className="mt-6 text-xl">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{description}</p>
    </article>
  );
}

export function OfferingCard({ id, title, description, category, highlights, icon }: Offering) {
  return (
    <article
      id={id}
      className="flex h-full flex-col rounded-2xl p-7 ring-1 ring-line transition-shadow duration-300 ring-inset target:ring-2 target:ring-steel hover:shadow-panel lg:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <IconBadge icon={icon} />
        <span className="label text-steel">{category === "Products" ? "Product" : "Service"}</span>
      </div>
      <h3 className="mt-6 text-xl">{title}</h3>
      <p className="mt-2 mb-6 leading-relaxed text-muted">{description}</p>
      <ul className="mt-auto space-y-2.5">
        {highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2.5">
            <Check className="mt-1 size-4 shrink-0 text-steel" aria-hidden="true" />
            {highlight}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function ClientCard({ name, logo }: Client) {
  return (
    <article className="group flex h-full flex-col items-center rounded-2xl bg-white px-4 py-7 text-center ring-1 ring-line transition-shadow duration-300 ring-inset hover:shadow-panel sm:px-5 sm:py-8">
      <Image
        src={logo}
        alt=""
        width={128}
        height={128}
        className="size-24 object-contain transition-transform duration-500 ease-smooth group-hover:scale-105 sm:size-28 xl:size-32"
      />
      <h3 className="mt-6 text-lg leading-tight text-pretty xl:text-xl">{name}</h3>
    </article>
  );
}

export function TestimonialCard({ quote, name, role }: Testimonial) {
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-7 lg:p-8">
      <Quote className="size-7 text-steel" strokeWidth={1.75} aria-hidden="true" />
      <blockquote className="mt-5 text-lg leading-relaxed">{quote}</blockquote>
      <figcaption className="mt-auto pt-7">
        <span className="block font-medium">{name}</span>
        <span className="text-muted">{role}</span>
      </figcaption>
    </figure>
  );
}
