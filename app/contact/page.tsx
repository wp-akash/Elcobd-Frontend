import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import BrandIcon from "@/components/BrandIcon";
import { IconBadge } from "@/components/Cards";
import ContactForm from "@/components/ContactForm";
import EmailLink from "@/components/EmailLink";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { contact } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact ELCO Trade International in Dhaka, Bangladesh by phone, email or enquiry form.",
  alternates: { canonical: "/contact" },
};

const linkClass = "underline-offset-4 transition-colors hover:text-steel hover:underline";

const details: { title: string; icon: LucideIcon; content: React.ReactNode }[] = [
  {
    title: "Phone",
    icon: Phone,
    content: contact.phones.map(({ label, href }) => (
      <span key={href} className="block">
        <a href={href} className={linkClass}>
          {label}
        </a>
      </span>
    )),
  },
  {
    title: "Email",
    icon: Mail,
    content: contact.emails.map((email) => (
      <span key={email} className="block">
        <EmailLink email={email} className={linkClass} />
      </span>
    )),
  },
  { title: "Office", icon: MapPin, content: contact.address },
  {
    title: "Business hours",
    icon: Clock,
    content: contact.hours.map((line) => (
      <span key={line} className="block">
        {line}
      </span>
    )),
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        current="Contact"
        title="Contact"
        description="Tell us what you need and our team will respond with suitable sourcing options."
      />

      <section className="section">
        <div className="container-page grid items-start gap-14 lg:grid-cols-[3fr_2fr] lg:gap-16 xl:gap-24">
          <div>
            <SectionHeader title="Send an enquiry" />
            <ContactForm />
          </div>

          <aside className="rounded-3xl bg-surface p-5 sm:p-10 lg:p-8 xl:p-10">
            <h2 className="text-2xl leading-tight lg:text-3xl">Talk to us directly</h2>
            <dl className="mt-4 divide-y divide-line">
              {details.map(({ title, icon, content }) => (
                <div key={title} className="flex gap-4 py-5">
                  <IconBadge icon={icon} />
                  <div className="min-w-0">
                    <dt className="text-sm text-muted">{title}</dt>
                    <dd className="mt-0.5 leading-snug sm:text-lg lg:text-base xl:text-lg font-medium wrap-anywhere">{content}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-4 w-full bg-brand text-white hover:brightness-120"
            >
              <BrandIcon name="whatsapp" className="size-5 shrink-0" />
              Chat on WhatsApp
            </a>
          </aside>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="container-page">
          <SectionHeader
            title="Find us"
            description={contact.address}
            action={
              <a
                href={contact.mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-brand text-white hover:brightness-120"
              >
                Open in Google Maps
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            }
          />
          <iframe
            src={contact.mapEmbedUrl}
            title={`Map showing ${contact.address}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-10 h-96 w-full rounded-3xl bg-surface lg:h-[30rem]"
          />
        </div>
      </section>
    </>
  );
}
