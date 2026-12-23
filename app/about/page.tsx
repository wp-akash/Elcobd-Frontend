import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, ProfileButton } from "@/components/Button";
import { FeatureCard, IconBadge } from "@/components/Cards";
import CeoPortrait from "@/components/CeoPortrait";
import CtaBanner from "@/components/CtaBanner";
import ParallaxImage from "@/components/ParallaxImage";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { ceo, coreValues, images, missionVision, principalCountries, story, strengths, team } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ELCO Trade International, a Dhaka-based defence trading and procurement company: our story, mission, values and strengths.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        current="About Us"
        title="About Us"
        description="An international trading and procurement partner for the defence and security organisations of Bangladesh."
      />

      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeader title={story.title} />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8">
              <ProfileButton>Download Company Profile</ProfileButton>
            </div>
          </Reveal>
          <ParallaxImage
            src={images.story.src}
            alt={images.story.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-4/3 lg:aspect-square"
          />
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="container-page">
          <SectionHeader title="Mission, vision and values" inverted />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {missionVision.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl bg-navy-light p-8 lg:p-10">
                <Icon className="size-9 text-steel-light" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-6 text-2xl">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/80">{description}</p>
              </article>
            ))}
          </div>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map(({ title, description, icon: Icon }) => (
              <li key={title}>
                <Icon className="size-7 text-steel-light" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 text-xl">{title}</h3>
                <p className="mt-1 leading-relaxed text-white/75">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeader title="Why choose us" description="What customers and manufacturers can rely on." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((strength, index) => (
              <li key={strength.title}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <FeatureCard {...strength} />
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-16 border-t border-line pt-10">
            <h3 className="text-2xl">Countries our principals come from</h3>
            <ul className="mt-6 flex flex-wrap gap-3">
              {principalCountries.map(({ name, flag }) => (
                <li key={name} className="flex items-center gap-3 rounded-full px-5 py-2.5 font-medium ring-1 ring-line ring-inset">
                  <Image src={flag} alt="" width={24} height={16} className="h-4 w-6 rounded-xs ring-1 ring-navy/10" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section mb-20 bg-surface lg:mb-28">
        <div className="container-page">
          <SectionHeader title="Leadership and team" />
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <article className="flex flex-col gap-6 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
              <CeoPortrait sizes="12rem" className="aspect-square w-48 shrink-0 rounded-3xl" />
              <div>
                <h3 className="text-2xl">{ceo.name}</h3>
                <p className="mt-1 mb-4 text-muted">{ceo.designation}</p>
                <ButtonLink href="/message-from-ceo">Read the message</ButtonLink>
              </div>
            </article>
            <ul className="divide-y divide-line border-y border-line">
              {team.map(({ title, description, icon }) => (
                <li key={title} className="flex items-center gap-5 py-5">
                  <IconBadge icon={icon} />
                  <div>
                    <h3 className="text-xl">{title}</h3>
                    <p className="text-muted">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Work with a partner who knows the sector"
        description="Share your requirement and we will come back with the right options."
        label="Contact us"
      />
    </>
  );
}
