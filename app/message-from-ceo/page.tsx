import type { Metadata } from "next";
import Image from "next/image";
import { Quote } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { ceo, site } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Message from the CEO",
  description: `A message from ${ceo.name}, ${ceo.designation} of ${site.legalName}, on our principles, people and plans.`,
  alternates: { canonical: "/message-from-ceo" },
};

export default function CeoMessagePage() {
  return (
    <>
      <PageHero
        current="Message from CEO"
        title="Message from the CEO"
        description="Our principles, our people and where we are heading."
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-20">
          <figure className="relative isolate flex flex-col overflow-hidden rounded-3xl bg-linear-to-br from-steel to-navy to-70% p-8 text-white sm:p-10 lg:sticky lg:top-28 lg:min-h-120 lg:self-start">
            <Image
              src="/shield-white.svg"
              alt=""
              width={320}
              height={320}
              className="absolute -right-16 -bottom-16 -z-10 size-80 object-contain opacity-5"
            />
            <Quote className="size-12 fill-current text-white/25" strokeWidth={0} aria-hidden="true" />
            <blockquote className="mt-8 mb-12 font-display text-3xl leading-tight font-semibold text-balance uppercase xl:text-4xl">
              {ceo.quote}
            </blockquote>
            <figcaption className="mt-auto border-t border-white/20 pt-6">
              <span className="block font-display text-xl font-semibold uppercase">{ceo.name}</span>
              <span className="mt-1 block text-white/75">{ceo.designation}</span>
            </figcaption>
          </figure>

          <Reveal>
            <p className="text-2xl font-medium lg:text-3xl">{ceo.greeting}</p>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {ceo.sections.map(({ heading, body }) => (
                <div key={heading} className="py-8">
                  <h2 className="text-2xl">{heading}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-lg leading-relaxed">{ceo.closing}</p>
            <div className="mt-8">
              <p className="text-muted">Sincerely,</p>
              <p className="mt-2 font-display text-2xl font-semibold uppercase">{ceo.name}</p>
              <p className="mt-1 mb-3">{ceo.designation}</p>
              <p className="font-medium text-steel">{site.legalName}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Start a conversation with us"
        description="Our team is ready to discuss your next requirement."
        label="Contact us"
      />
    </>
  );
}
