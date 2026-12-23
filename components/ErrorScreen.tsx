import Image from "next/image";

type ErrorScreenProps = {
  title: string;
  description: string;
  /** Shows "404", with the shield as the zero. Otherwise the shield stands alone. */
  notFound?: boolean;
  /** Buttons. */
  children: React.ReactNode;
};

/** Full-height message for `app/not-found.tsx` and `app/error.tsx`. */
export default function ErrorScreen({ title, description, notFound = false, children }: ErrorScreenProps) {
  return (
    <section className="border-b border-white/10 bg-navy text-white">
      <div className="container-page grid min-h-[calc(100svh-81px)] content-center items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16">
        <div
          className="flex items-center gap-3 font-display text-[9rem] leading-none font-bold motion-safe:animate-rise sm:gap-5 sm:text-[14rem] lg:order-last lg:justify-self-end lg:text-[13rem] xl:text-[17rem]"
          aria-hidden="true"
        >
          {notFound && <span>4</span>}
          <Image
            src="/shield-white.svg"
            alt=""
            width={760}
            height={946}
            unoptimized
            loading="eager"
            className="h-[0.78em] w-auto"
          />
          {notFound && <span>4</span>}
        </div>
        <div className="motion-safe:animate-rise motion-safe:[animation-delay:120ms]">
          <h1 className="text-4xl leading-none font-bold sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">{description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
        </div>
      </div>
    </section>
  );
}
