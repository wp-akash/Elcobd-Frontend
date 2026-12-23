"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import { navigation, site } from "@/data/siteData";
import { useScrolledPast } from "@/lib/useScrolledPast";

export default function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolledPast(24);
  // See-through only over the home page photo; solid white everywhere else.
  const overlay = pathname === "/" && !scrolled;

  const linkColor = (active: boolean) => {
    if (overlay) return active ? "text-white" : "text-white/75 hover:text-white";
    return active ? "text-navy" : "text-muted hover:text-navy";
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        overlay ? "border-transparent text-white" : "border-line bg-white"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.legalName}, home`} className="shrink-0">
          <Logo inverted={overlay} />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-3.5 xl:gap-8">
            {navigation.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`py-2 label text-[0.94rem] tracking-wide whitespace-nowrap xl:text-base xl:tracking-[0.1em] transition-colors ${linkColor(active)}`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          href="/contact"
          className="hidden bg-brand px-5 py-2.5 font-display text-sm font-semibold tracking-widest whitespace-nowrap text-white uppercase transition duration-200 hover:brightness-120 lg:block"
        >
          Get in Touch
        </Link>

        <MobileMenu />
      </div>
    </header>
  );
}
