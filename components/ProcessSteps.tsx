import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { processSteps } from "@/data/siteData";

export default function ProcessSteps() {
  return (
    <section className="section bg-navy text-white">
      <div className="container-page">
        <SectionHeader title="How we work" description="One accountable team, from first enquiry to long-term support." inverted />
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {processSteps.map(({ title, description }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.08}>
                <div className="flex items-center gap-4" aria-hidden="true">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white font-display text-xl font-semibold text-navy">
                    {index + 1}
                  </span>
                  <span className="h-px flex-1 bg-white/20" />
                </div>
                <h3 className="mt-6 text-2xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
