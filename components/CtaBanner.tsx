import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { images } from "@/data/siteData";

type CtaBannerProps = { title: string; description: string; label: string };

export default function CtaBanner({ title, description, label }: CtaBannerProps) {
  return (
    <section className="container-page pb-20 lg:pb-28">
      <div className="relative isolate overflow-hidden rounded-3xl bg-navy px-7 py-16 text-white sm:px-12 lg:px-20 lg:py-24">
        <div className="absolute inset-y-0 left-0 -z-20 w-full md:w-[140%]">
          <Image src={images.hero} alt="" fill sizes="120vw" className="object-cover object-[50%_60%]" />
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy to-navy/20" aria-hidden="true" />
        <h2 className="max-w-xl text-3xl leading-tight font-bold lg:text-4xl">{title}</h2>
        <p className="mt-4 mb-9 max-w-md text-lg leading-relaxed text-white/80">{description}</p>
        <ButtonLink href="/contact" variant="white">
          {label}
        </ButtonLink>
      </div>
    </section>
  );
}
