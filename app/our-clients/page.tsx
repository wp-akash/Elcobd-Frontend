import type { Metadata } from "next";
import { ClientCard, FeatureCard, TestimonialCard } from "@/components/Cards";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { clients, industries, showTestimonials, testimonials } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Our Clients",
  description:
    "The defence, law enforcement and public sector organisations in Bangladesh served by ELCO Trade International.",
  alternates: { canonical: "/our-clients" },
};

export default function ClientsPage() {
  return (
    <>
      <PageHero
        current="Our Clients"
        title="Our Clients"
        description="An enlisted supplier to leading defence, security and public sector organisations in Bangladesh."
      />

      <section className="section">
        <div className="container-page">
          <SectionHeader title="Organisations we serve" />
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
            {clients.map((client, index) => (
              <li key={client.name}>
                <Reveal delay={(index % 5) * 0.06} className="h-full">
                  <ClientCard {...client} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {showTestimonials && (
        <section className="section bg-surface">
          <div className="container-page">
            <SectionHeader title="Client feedback" />
            <ul className="mt-12 grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <li key={testimonial.quote}>
                  <TestimonialCard {...testimonial} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={showTestimonials ? "section" : "pb-20 lg:pb-28"}>
        <div className="container-page">
          <SectionHeader title="Industries served" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <li key={industry.title}>
                <Reveal delay={index * 0.08} className="h-full">
                  <FeatureCard {...industry} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        title="Let us support your organisation"
        description="Talk to our team about your current or upcoming requirements."
        label="Contact us"
      />
    </>
  );
}
