import { IconBadge } from "@/components/Cards";
import { heroHighlights } from "@/data/siteData";

/** Panel below the hero, pulled up so that it overlaps the hero image. */
export default function HeroHighlights() {
  return (
    <section aria-label="Why Elco" className="container-page relative z-10 -mt-12 lg:-mt-20">
      <ul className="grid gap-10 rounded-3xl bg-white p-7 shadow-panel sm:p-10 md:grid-cols-3 lg:gap-14 lg:p-12">
        {heroHighlights.map(({ title, description, icon }) => (
          <li key={title}>
            <IconBadge icon={icon} />
            <h2 className="mt-5 text-xl">{title}</h2>
            <p className="mt-2 leading-relaxed text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
