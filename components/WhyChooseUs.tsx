import { ButtonLink } from "@/components/Button";
import ParallaxImage from "@/components/ParallaxImage";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { images, strengths } from "@/data/siteData";

export default function WhyChooseUs() {
  return (
    <section className="section container-page grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-20">
      <ParallaxImage
        src={images.partnership.src}
        alt={images.partnership.alt}
        sizes="(min-width: 1024px) 60vw, 130vw"
        className="aspect-4/3 lg:aspect-auto"
      />
      <div>
        <SectionHeader title="Why choose us" description="What customers and manufacturers can rely on." />
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {strengths.map(({ title, description, icon: Icon }, index) => (
            <li key={title}>
              <Reveal delay={(index % 2) * 0.08}>
                <Icon className="size-7 text-steel" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-4 text-xl">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink href="/about">About our company</ButtonLink>
        </div>
      </div>
    </section>
  );
}
