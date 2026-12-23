"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import BrandIcon from "@/components/BrandIcon";
import EmailLink from "@/components/EmailLink";
import Logo from "@/components/Logo";
import { contact, navigation, socialLinks } from "@/data/siteData";

/**
 * Menu button and off-canvas panel for small screens. The native dialog keeps
 * focus inside, closes on Escape and returns focus to the button.
 */
export default function MobileMenu() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const close = () => dialogRef.current?.close();

  // The desktop menu takes over from the lg breakpoint.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && dialogRef.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={show}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Open menu"
        className="-mr-2.5 grid size-11 cursor-pointer place-items-center"
      >
        <Menu className="size-7" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        // Only the backdrop reports the dialog itself as the click target.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="offcanvas m-0 ml-auto h-dvh max-h-none w-[86vw] max-w-sm bg-white text-navy"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-20 shrink-0 items-center justify-between border-b border-line px-6">
            <Logo />
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="grid size-11 cursor-pointer place-items-center bg-surface transition-colors hover:bg-line"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between overflow-y-auto overscroll-contain">
            <nav aria-label="Mobile" className="py-3">
              <ul>
                {navigation.map(({ label, href }) => {
                  const active = pathname === href;
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between px-6 py-3.5 font-display text-xl font-semibold tracking-wide uppercase transition-colors -outline-offset-2 ${
                          active
                            ? "bg-navy text-white"
                            : "hover:bg-surface"
                        }`}
                      >
                        {label}
                        <ArrowRight
                          className={`size-5 ${active ? "" : "text-muted/50"}`}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-line px-6 pt-5 pb-6">
              <div className="flex gap-3">
                <Phone className="mt-2.5 size-5 shrink-0 text-steel" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  {contact.phones.map(({ label, href }) => (
                    <a key={href} href={href} className="block py-2">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-2.5 size-5 shrink-0 text-steel" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  {contact.emails.map((email) => (
                    <EmailLink key={email} email={email} className="block py-2" />
                  ))}
                </div>
              </div>
              <Link href="/contact" onClick={close} className="mt-4 btn w-full bg-brand text-white">
                Get in touch
              </Link>
              <ul className="mt-5 flex gap-3" aria-label="Social media">
                {socialLinks.map(({ name, label, href }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} (opens in a new tab)`}
                      className="grid size-11 place-items-center ring-1 ring-line transition-colors ring-inset hover:bg-navy hover:text-white"
                    >
                      <BrandIcon name={name} className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
