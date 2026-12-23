import { IconBadge } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { industries } from "@/data/siteData";

export default function Sectors() {
  return (
    <section className="section bg-surface">
      <div className="container-page">
        <SectionHeader title="Sectors we serve" description="Where our equipment and support are put to work." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {industries.map(({ title, description, icon }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.08} className="h-full">
                <article className="h-full rounded-2xl bg-white p-7 transition-shadow duration-300 hover:shadow-panel">
                  <IconBadge icon={icon} />
                  <h3 className="mt-8 text-2xl leading-tight">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
