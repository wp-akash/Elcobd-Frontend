import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import OfferingsGrid from "@/components/OfferingsGrid";
import PageHero from "@/components/PageHero";
import ProcessSteps from "@/components/ProcessSteps";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Products & Services",
  description:
    "Defence, security and communication equipment, plus local representation, procurement, subcontracting and after-sales support.",
  alternates: { canonical: "/products-services" },
};

export default function ProductsServicesPage() {
  return (
    <>
      <PageHero
        current="Products & Services"
        title="Products & Services"
        description="Equipment and support for the Armed Forces, police and border security organisations of Bangladesh."
      />

      <section className="section">
        <div className="container-page">
          <SectionHeader
            title="Our capabilities"
            description="Defence items are supplied only to authorised government customers through formal procurement."
          />
          <OfferingsGrid />
        </div>
      </section>

      <div className="mb-20 lg:mb-28">
        <ProcessSteps />
      </div>

      <CtaBanner
        title="Have a requirement in mind?"
        description="Send us the specification and we will find suitable options."
        label="Make an inquiry"
      />
    </>
  );
}
