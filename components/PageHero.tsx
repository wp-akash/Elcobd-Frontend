import Link from "next/link";
import { ChevronRight } from "lucide-react";

type PageHeroProps = { title: string; description: string; current: string };

/** Inner page title band with breadcrumb, on a plain background. */
export default function PageHero({ title, description, current }: PageHeroProps) {
  return (
    <section className="bg-navy text-white">
      <div className="container-page py-14 motion-safe:animate-rise lg:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm">
            <li>
              <Link href="/" className="py-1 text-white/75 transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-4 text-white/50" />
            </li>
            <li aria-current="page">{current}</li>
          </ol>
        </nav>
        <h1 className="mt-4 text-4xl leading-none font-bold lg:text-5xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{description}</p>
      </div>
    </section>
  );
}
