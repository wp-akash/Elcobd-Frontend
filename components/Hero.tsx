import Image from "next/image";
import { ButtonLink, ProfileButton } from "@/components/Button";
import { hero, images } from "@/data/siteData";

/** Sits underneath the transparent header, hence the negative top margin. */
export default function Hero() {
  return (
    <section className="relative isolate -mt-[81px] overflow-hidden bg-navy text-white">
      {/* Taller than the section, so the ship sits below the text. */}
      <div className="absolute inset-x-0 top-0 -z-20 h-[148%]">
        <Image
          src={images.hero}
          alt=""
          fill
          preload
          sizes="(min-width: 640px) 140vw, 480vw"
          className="object-cover object-[54%_center]"
        />
      </div>
      <div
        className="absolute inset-0 -z-10 bg-linear-to-b from-navy/85 via-navy/60 via-60% to-navy/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-linear-to-r from-navy/60 to-transparent to-70%"
        aria-hidden="true"
      />
      <div className="container-page flex min-h-svh flex-col items-start justify-center pt-32 pb-24 lg:pt-24">
        <h1 className="max-w-4xl text-balance text-[3.25rem] leading-none font-bold motion-safe:animate-rise sm:text-7xl lg:text-[5.25rem]">
          {hero.title} {hero.highlight}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 motion-safe:animate-rise motion-safe:[animation-delay:120ms] lg:text-xl lg:leading-relaxed">
          {hero.description}
        </p>
        <div className="mt-9 flex w-full flex-col gap-3 motion-safe:animate-rise motion-safe:[animation-delay:240ms] sm:flex-row">
          <ButtonLink href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </ButtonLink>
          <ProfileButton variant="outline">Company Profile</ProfileButton>
        </div>
      </div>
    </section>
  );
}
