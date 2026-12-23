import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import CeoPortrait from "@/components/CeoPortrait";
import CtaBanner from "@/components/CtaBanner";
import Hero from "@/components/Hero";
import HeroHighlights from "@/components/HeroHighlights";
import OfferingPhotoCards from "@/components/OfferingPhotoCards";
import OfferingShowcase from "@/components/OfferingShowcase";
import ParallaxImage from "@/components/ParallaxImage";
import Principals from "@/components/Principals";
import ProcessSteps from "@/components/ProcessSteps";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import Sectors from "@/components/Sectors";
import StatCounter from "@/components/StatCounter";
import WhyChooseUs from "@/components/WhyChooseUs";
import { ceo, clients, images, overview, site, stats } from "@/data/siteData";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Trusted to Deliver Excellence` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const [lead, ...details] = overview.paragraphs;

  return (
    <>
      <Hero />
      <HeroHighlights />

      <section className="section container-page">
        <Reveal className="grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <SectionHeader title={overview.title} />
          <div>
            <p className="text-xl leading-relaxed text-pretty lg:text-[1.375rem] lg:leading-relaxed">
              {lead}
            </p>
            {details.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-5 text-lg leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
            <div className="mt-8">
              <ButtonLink href="/about">More about us</ButtonLink>
            </div>
          </div>
        </Reveal>
        <ParallaxImage
          src={images.about.src}
          alt={images.about.alt}
          sizes="85vw"
          className="mt-14 aspect-4/3 sm:aspect-2/1 lg:mt-20 lg:aspect-5/2"
        />
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-16 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </dl>
      </section>

      <section className="section bg-surface">
        <div className="container-page">
          <SectionHeader
            title="What we supply"
            description="A selection from our twelve business areas."
            action={
              <ButtonLink href="/products-services">
                All products & services
              </ButtonLink>
            }
          />
          <div className="mt-12 lg:mt-16">
            <OfferingShowcase />
          </div>
        </div>
      </section>

      {/* <section className="section bg-navy text-white">
        <div className="container-page">
          <SectionHeader
            eyebrow="Area of business"
            title="Here are our business areas"
            inverted
            action={
              <ButtonLink href="/products-services" variant="white">
                View all areas
              </ButtonLink>
            }
          />
          <div className="mt-12">
            <OfferingPhotoCards />
          </div>
        </div>
      </section> */}

      <section className="section container-page">
        <Reveal className="grid items-center gap-10 md:grid-cols-[1fr_2fr] lg:gap-20">
          <CeoPortrait
            sizes="(min-width: 768px) 33vw, 100vw"
            className="aspect-square w-full max-w-xs rounded-3xl md:max-w-none"
          />
          <div>
            <h2 className="label text-steel">Message from CEO</h2>
            <blockquote className="mt-5 font-display text-3xl leading-tight font-semibold text-balance uppercase lg:text-4xl">
              “{ceo.quote}”
            </blockquote>
            <p className="mt-8 font-medium">{ceo.name}</p>
            <p className="mb-8 text-muted">{ceo.designation}</p>
            <ButtonLink href="/message-from-ceo">Read the message</ButtonLink>
          </div>
        </Reveal>
      </section>

      <Sectors />

      <WhyChooseUs />
      <ProcessSteps />
      <Principals />
      <section className="section container-page">
        <SectionHeader
          title="Our clients"
          description="Enlisted supplier to leading public organisations of Bangladesh."
          action={<ButtonLink href="/our-clients">See all clients</ButtonLink>}
        />
        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {clients.slice(0, 6).map(({ name, logo }) => (
            <li
              key={name}
              className="group flex flex-col items-center text-center"
            >
              <Image
                src={logo}
                alt=""
                width={112}
                height={112}
                className="size-24 object-contain transition-transform duration-500 ease-smooth group-hover:scale-115 motion-reduce:transition-none lg:size-28"
              />
              <h3 className="mt-5 text-lg leading-tight text-pretty">{name}</h3>
            </li>
          ))}
        </ul>
      </section>
      {/* <div className="pt-20 lg:pt-28">
        <CtaBanner
          title="Need our company profile?"
          description="Tell us what you need and we will send the right information."
          label="Contact us"
        />
      </div> */}
    </>
  );
}
