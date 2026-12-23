import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import BrandIcon from "@/components/BrandIcon";
import EmailLink from "@/components/EmailLink";
import Logo from "@/components/Logo";
import { contact, navigation, site, socialLinks } from "@/data/siteData";

const headingClass = "label text-white/70";
const linkClass = "text-white/85 transition-colors hover:text-steel-light";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-page grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_auto] lg:py-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo inverted />
          <p className="mt-7 font-display text-2xl font-semibold uppercase">{site.tagline}</p>
          <p className="mt-3 max-w-sm leading-relaxed text-white/75">{site.description}</p>
          <ul className="mt-6 flex gap-3" aria-label="Social media">
            {socialLinks.map(({ name, label, href }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="grid size-11 place-items-center ring-1 ring-white/25 transition-colors ring-inset hover:bg-white hover:text-navy"
                >
                  <BrandIcon name={name} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className={headingClass}>Quick Links</p>
          <ul className="mt-4 space-y-1">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={`inline-block py-1 ${linkClass}`}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={headingClass}>Contact</p>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-steel-light" aria-hidden="true" />
              <div className="flex flex-col items-start gap-1">
                {contact.emails.map((email) => (
                  <EmailLink key={email} email={email} className={linkClass} />
                ))}
              </div>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-steel-light" aria-hidden="true" />
              <div className="flex flex-col items-start gap-1">
                {contact.phones.map(({ label, href }) => (
                  <a key={href} href={href} className={linkClass}>
                    {label}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-steel-light" aria-hidden="true" />
              <a href={contact.mapLinkUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 pt-6 pb-24 text-sm text-white/70 sm:flex-row lg:pb-6">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="sm:border-l sm:border-white/25 sm:pl-2">
            Developed by{" "}
            <a
              href="https://theicthub.com/"
              target="_blank"
              rel="noopener"
              aria-label="The ICT Hub (opens in a new tab)"
              className="font-medium text-white underline-offset-4 transition-colors hover:text-steel-light hover:underline"
            >
              The ICT Hub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
