"use client";

import { useEffect } from "react";
import { RotateCw } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import ErrorScreen from "@/components/ErrorScreen";

type ErrorPageProps = { error: unknown; retry: () => void };

/** Replaces a page that fails while it is showing. The header and footer stay. */
export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorScreen
      title="Something went wrong"
      description="This page could not be shown. Please try again. If it keeps happening, contact us by phone or email."
    >
      <button type="button" onClick={() => retry()} className="btn cursor-pointer bg-brand text-white hover:brightness-120">
        Try again
        <RotateCw className="size-4 shrink-0" aria-hidden="true" />
      </button>
      <ButtonLink href="/" variant="outline">
        Back to home
      </ButtonLink>
    </ErrorScreen>
  );
}
