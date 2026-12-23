import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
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

/** Downloads the company profile PDF once its path is set in siteData. */
export function ProfileButton({ children, variant = "primary" }: Omit<ButtonLinkProps, "href">) {
  return (
    <a
      href={companyProfileUrl}
      download={companyProfileUrl === "#" ? undefined : true}
      className={`group btn ${variants[variant]}`}
    >
      {children}
      <Download
        className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
