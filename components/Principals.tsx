import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { principalCountries } from "@/data/siteData";

export default function Principals() {
  return (
    <section className="section bg-surface">
      <div className="container-page">
        <SectionHeader
          title="Our global principals"
          description={`We work with manufacturers from ${principalCountries.length} countries and act as their local contact in Bangladesh.`}
          action={<ButtonLink href="/contact">Partner with us</ButtonLink>}
        />
        <Reveal className="mt-12">
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-5 xl:grid-cols-10">
            {principalCountries.map(({ name, flag }) => (
              <li
                key={name}
                className="group flex flex-col items-center gap-3 rounded-2xl bg-white px-2 py-4 text-center transition-shadow duration-300 hover:shadow-panel sm:py-5"
              >
                <Image
                  src={flag}
                  alt=""
                  width={60}
                  height={40}
                  className="h-8 w-12 shrink-0 rounded-sm object-cover ring-1 ring-navy/10 transition-transform duration-500 ease-smooth group-hover:scale-110 motion-reduce:transition-none sm:h-10 sm:w-15"
                />
                <span className="flex grow items-center font-display text-sm leading-tight font-semibold uppercase sm:text-base xl:text-sm">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
