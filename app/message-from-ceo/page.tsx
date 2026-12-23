import type { Metadata } from "next";
import CeoPortrait from "@/components/CeoPortrait";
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
        <div className="container-page grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <figure className="mx-auto max-w-md lg:sticky lg:top-28">
              <CeoPortrait sizes="(min-width: 1024px) 40vw, 28rem" className="aspect-4/5 rounded-3xl" />
              <figcaption className="pt-5">
                <span className="block font-display text-2xl font-semibold uppercase">{ceo.name}</span>
                <span className="text-muted">{ceo.designation}</span>
              </figcaption>
            </figure>
          </div>

          <Reveal>
            <blockquote className="font-display text-3xl leading-tight font-semibold text-balance uppercase lg:text-4xl">
              “{ceo.quote}”
            </blockquote>
            <div className="mt-10 max-w-2xl text-lg leading-relaxed text-muted">
              <p className="text-navy">{ceo.greeting}</p>
              {ceo.sections.map(({ heading, body }) => (
                <div key={heading} className="mt-8">
                  <h2 className="text-2xl text-navy">{heading}</h2>
                  <p className="mt-2">{body}</p>
                </div>
              ))}
              <p className="mt-8">{ceo.closing}</p>
            </div>
            <div className="mt-10 max-w-2xl border-t border-line pt-6">
              <p className="text-muted">Sincerely,</p>
              <p className="mt-2 font-display text-2xl font-semibold uppercase">{ceo.name}</p>
              <p className="mt-1">{ceo.designation}</p>
              <p className="text-steel">{site.legalName}</p>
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
