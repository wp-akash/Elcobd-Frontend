import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import ErrorScreen from "@/components/ErrorScreen";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <ErrorScreen
      notFound
      title="Page not found"
      description="The page may have moved, or the address may be mistyped. Go back to the home page, or tell us what you were looking for."
    >
      <ButtonLink href="/">Back to home</ButtonLink>
      <ButtonLink href="/contact" variant="outline">
        Contact us
      </ButtonLink>
    </ErrorScreen>
  );
}
