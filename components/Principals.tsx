import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { principalCountries } from "@/data/siteData";

export default function Principals() {
  return (
    <section className="section bg-surface">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-20">
        <div>
          <SectionHeader
            title="Our global principals"
            description={`We work with manufacturers from ${principalCountries.length} countries and act as their local contact in Bangladesh.`}
          />
          <div className="mt-8">
            <ButtonLink href="/contact">Partner with us</ButtonLink>
          </div>
        </div>
        <Reveal>
          <ul className="grid grid-cols-3 gap-3 sm:gap-4">
            {principalCountries.map(({ name, flag }) => (
              <li
                key={name}
                className="group flex flex-col items-center gap-3 rounded-2xl bg-white px-2 py-5 text-center transition-shadow duration-300 hover:shadow-panel xl:flex-row xl:gap-5 xl:p-6 xl:text-left"
              >
                <Image
                  src={flag}
                  alt=""
                  width={60}
                  height={40}
                  className="h-8 w-12 shrink-0 rounded-sm ring-1 ring-navy/10 transition-transform duration-500 ease-smooth group-hover:scale-110 motion-reduce:transition-none sm:h-10 sm:w-15"
                />
                <span className="font-display text-base leading-tight font-semibold uppercase sm:text-xl">{name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
