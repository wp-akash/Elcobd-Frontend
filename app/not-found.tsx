import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <h1 className="text-4xl leading-none font-bold lg:text-5xl">Page not found</h1>
      <p className="mt-5 mb-8 max-w-md text-lg leading-relaxed text-muted">
        The page may have moved, or the address may be mistyped.
      </p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </section>
  );
}
