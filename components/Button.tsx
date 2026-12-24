import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { companyProfileUrl } from "@/data/siteData";

const variants = {
  primary: "bg-brand text-white hover:brightness-120",
  white: "bg-white text-navy hover:bg-surface",
  outline: "bg-navy/40 text-white ring-1 ring-white/60 ring-inset hover:bg-white/10",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link href={href} className={`group btn ${variants[variant]}`}>
      {children}
      <ArrowRight
        className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}

/** Opens the company profile PDF in a new tab. */
export function ProfileButton({ children, variant = "primary" }: Omit<ButtonLinkProps, "href">) {
  return (
    <a
      href={companyProfileUrl}
      target="_blank"
      rel="noopener"
      className={`group btn ${variants[variant]}`}
    >
      {children}
      <span className="sr-only">(PDF, opens in a new tab)</span>
      <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
