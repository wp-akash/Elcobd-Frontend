/**
 * All editable site content lives here: text, links, images and contact info.
 * Entries marked PLACEHOLDER should be replaced before the site goes live.
 */
import type { BrandName } from "@/components/BrandIcon";
import {
  Anchor,
  Award,
  Crosshair,
  Earth,
  FileCheck,
  Gem,
  Globe,
  Handshake,
  HardHat,
  Lock,
  PackageSearch,
  Plane,
  Radar,
  Radio,
  RadioTower,
  ShieldCheck,
  ShieldHalf,
  Ship,
  Siren,
  Target,
  Truck,
  Users,
  Waypoints,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${width}&q=85&auto=format&fit=crop`;

/* ------------------------------------------------------------------ */
/* Company, navigation and contact                                     */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Elco Trade",
  legalName: "ELCO Trade International",
  tagline: "Trusted to deliver excellence.",
  description:
    "Bangladesh-based international trading and procurement company supplying the Armed Forces and Law Enforcement Agencies.",
  // Set NEXT_PUBLIC_SITE_URL to use another domain, such as a staging site.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.elcobd.net",
};

// PLACEHOLDER: put the PDF in /public and set this to its path, such as
// "/company-profile.pdf". Every company profile button uses it.
export const companyProfileUrl: string = "#";

export type NavItem = { label: string; href: string };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Message from CEO", href: "/message-from-ceo" },
  { label: "Products & Services", href: "/products-services" },
  { label: "Our Clients", href: "/our-clients" },
  { label: "Contact", href: "/contact" },
];

// The footer shows each part on its own line.
const addressLines = ["House: 500 (4th Floor), Road: 34, Mohakhali DOHS,", "Dhaka-1206, Bangladesh."];

export const contact = {
  addressLines,
  address: addressLines.join(" "),
  phones: [
    { label: "+880 1601 441129", href: "tel:+8801601441129" },
    { label: "+880 2 9836565", href: "tel:+88029836565" },
  ],
  // Country code + number, digits only. The text is pre-filled in the chat.
  whatsappHref: `https://wa.me/8801601441129?text=${encodeURIComponent("Hello Elco Trade, I would like to make an enquiry.")}`,
  // The first address is the main one.
  emails: ["info@elcobd.net", "elcotradeint.info@gmail.com"],
  // PLACEHOLDER: confirm the real opening hours.
  hours: ["Sun – Thu: 9:00 – 18:00", "Fri – Sat: Closed"],
  // Position of House 500, Road 34, Mohakhali DOHS.
  mapEmbedUrl:
    "https://www.google.com/maps?q=23.7780656,90.3942957+(ELCO+Trade+International)&z=17&hl=en&output=embed",
  mapLinkUrl: "https://www.google.com/maps/search/?api=1&query=23.7780656%2C90.3942957",
};

// PLACEHOLDER: replace the Facebook, LinkedIn and YouTube links with the company's
// own pages, or delete the lines that are not needed.
export const socialLinks: { name: BrandName; label: string; href: string }[] = [
  { name: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  { name: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
  { name: "whatsapp", label: "WhatsApp", href: contact.whatsappHref },
];

/* ------------------------------------------------------------------ */
/* Images                                                              */
/* ------------------------------------------------------------------ */

export const images = {
  hero: unsplash("1719553946838-1190abdeee92", 3840),
  // Layered over the ship in the hero. Both need a dark subject on a plain, lighter sky.
  heroArmy: unsplash("1661614100971-ce3b3335138d", 2000),
  heroAirForce: unsplash("1759610900660-b86f99e57c10", 2000),
  about: {
    src: unsplash("1613690399151-65ea69478674", 3840),
    alt: "Aerial view of a loaded container ship crossing a deep blue sea",
  },
  story: {
    src: unsplash("1605745341112-85968b19335b", 2000),
    alt: "Loaded container ship at sea",
  },
  support: {
    src: unsplash("1485310818226-f01c4269687f", 2000),
    alt: "Technician inspecting the underside of an aircraft wing",
  },
  // Portrait photo in /public. Set to null to show a neutral placeholder.
  ceoPortrait: "/ceo-portrait.jpg" as string | null,
};

/* ------------------------------------------------------------------ */
/* Shared types                                                        */
/* ------------------------------------------------------------------ */

export type Feature = { title: string; description: string; icon: LucideIcon };

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  title: "Trusted to deliver",
  highlight: "excellence.",
  description:
    "Over a decade of sourcing defence, security and communication equipment for Bangladesh from proven manufacturers worldwide.",
  primaryCta: { label: "Explore Products & Services", href: "/products-services" },
  secondaryCta: { label: "Contact Us", href: "/contact" },
};

/* Panel that overlaps the bottom of the hero. */
export const heroHighlights: Feature[] = [
  {
    title: "Trusted",
    description:
      "Enlisted supplier of DGDP, Bangladesh Police, Coast Guard and BGB with compliant, transparent procurement processes.",
    icon: ShieldCheck,
  },
  {
    title: "To Deliver",
    description:
      "Representing renowned manufacturers across Europe, the Middle East, Asia and North America for end-to-end sourcing.",
    icon: Earth,
  },
  {
    title: "Excellence",
    description:
      "A 10+ year pool of defence professionals with deep knowledge of the Bangladesh defence landscape.",
    icon: Handshake,
  },
];

export type Stat = { value: number; suffix?: string; label: string };

export const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Years of experience" },
  { value: 22, label: "Client organisations" },
  { value: 12, label: "Business areas" },
  { value: 9, label: "Principal countries" },
];

export const overview = {
  title: "Sourcing the world for Bangladesh",
  paragraphs: [
    "ELCO Trade International connects the Armed Forces and Law Enforcement Agencies of Bangladesh with equipment from established manufacturers in Europe, the Middle East, Asia and North America.",
    "Our team handles each requirement from first specification to final delivery, so customers deal with one accountable partner throughout.",
  ],
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const story = {
  title: "Built around the customer's requirement",
  paragraphs: [
    "ELCO Trade International is a Dhaka-based trading and procurement company focused on the defence and security sector.",
    "We are an enlisted supplier to the Directorate General of Defence Purchase, Bangladesh Police, Bangladesh Coast Guard and Border Guard Bangladesh, and we act locally for manufacturers based overseas.",
    "Our people combine commercial experience with practical knowledge of how defence procurement works in Bangladesh. That helps us match the right equipment to the need, and keep the process clear for both buyer and manufacturer.",
  ],
};

export const missionVision: Feature[] = [
  {
    title: "Our Mission",
    description: "To serve every customer with quality products, dependable service and honest advice.",
    icon: Target,
  },
  {
    title: "Our Vision",
    description:
      "To be the preferred local representative for overseas manufacturers, and a trusted subcontracting partner to EPC contractors.",
    icon: Globe,
  },
];

export const coreValues: Feature[] = [
  { title: "Integrity", description: "Transparent, compliant dealings at every stage.", icon: ShieldCheck },
  { title: "Commitment", description: "We stay with a requirement until it is delivered.", icon: Handshake },
  { title: "Quality", description: "Equipment only from qualified manufacturers.", icon: Gem },
  { title: "Confidentiality", description: "Sensitive requirements are handled with discretion.", icon: Lock },
];

export const strengths: Feature[] = [
  {
    title: "Enlisted supplier",
    description: "Registered with leading defence, police and public sector organisations in Bangladesh.",
    icon: FileCheck,
  },
  {
    title: "Global principals",
    description: "Working relationships with manufacturers across nine countries on three continents.",
    icon: Waypoints,
  },
  {
    title: "Sector expertise",
    description: "Advice from defence professionals who know the local operating environment.",
    icon: Award,
  },
  {
    title: "End-to-end support",
    description: "One team for tender, trials, delivery, training and spare parts.",
    icon: Wrench,
  },
  {
    title: "Responsive team",
    description: "Direct access to decision makers and prompt answers to enquiries.",
    icon: Zap,
  },
  {
    title: "Long-term partnership",
    description: "We plan for the full service life of the equipment, not only the sale.",
    icon: Users,
  },
];

/* Flags are 3:2 SVG files in /public/flags. */
export const principalCountries = [
  { name: "Austria", flag: "/flags/austria.svg" },
  { name: "Sweden", flag: "/flags/sweden.svg" },
  { name: "UAE", flag: "/flags/uae.svg" },
  { name: "India", flag: "/flags/india.svg" },
  { name: "United Kingdom", flag: "/flags/united-kingdom.svg" },
  { name: "Canada", flag: "/flags/canada.svg" },
  { name: "France", flag: "/flags/france.svg" },
  { name: "Hungary", flag: "/flags/hungary.svg" },
  { name: "Singapore", flag: "/flags/singapore.svg" },
];

/* PLACEHOLDER: functional teams, ready to be swapped for named people. */
export const team: Feature[] = [
  { title: "Procurement Desk", description: "Sourcing, negotiation and supplier management", icon: PackageSearch },
  { title: "Technical Advisory", description: "Specifications, trials and evaluation support", icon: Radar },
  { title: "Client Relations", description: "Tender coordination and after-sales contact", icon: Handshake },
];

/* ------------------------------------------------------------------ */
/* CEO                                                                 */
/* ------------------------------------------------------------------ */

/* PLACEHOLDER: draft wording. Have the CEO approve or replace it before launch. */
export const ceo = {
  name: "Muhammad Ruhul Amin",
  designation: "Chief Executive Officer",
  quote: "Every effort we make starts with the customer, and ends only when their requirement is met.",
  greeting: "Dear partners and customers,",
  sections: [
    {
      heading: "A simple principle",
      body: "ELCO Trade International was founded on the belief that the customer's requirement comes first. In our sector that calls for precision, discretion and reliability from the first enquiry to the final delivery.",
    },
    {
      heading: "People and partnerships",
      body: "Our professionals understand the Bangladesh defence environment, and our principals are respected manufacturers in Europe, the Middle East, Asia and North America. Bringing the two together lets us recommend technology that suits the real operational need.",
    },
    {
      heading: "Looking ahead",
      body: "We will keep investing in our team, our supplier network and the support we give after delivery. Whether your requirement is large or small, you can expect the same care from us.",
    },
  ],
  closing: "Thank you for your confidence. I look forward to working with you.",
};

/* ------------------------------------------------------------------ */
/* Products and services                                               */
/* ------------------------------------------------------------------ */

export type OfferingCategory = "Products" | "Services";

export type Offering = Feature & {
  id: string;
  category: OfferingCategory;
  highlights: string[];
  /** Photo for the expanding panels under "What we supply" on the home page. */
  panelImage?: string;
  /** Photo for the cards in the section below it. */
  cardImage?: string;
};

export const offerings: Offering[] = [
  {
    id: "helicopters-aircraft",
    cardImage: unsplash("1696272838777-dc15ac2446a6", 1200),
    panelImage: unsplash("1552140498-f448ffb1301f", 1400),
    category: "Products",
    title: "Helicopters & Aircraft",
    description: "Rotary and fixed-wing platforms for transport, patrol and training roles.",
    highlights: ["Manufacturer liaison", "Spares and training coordination"],
    icon: Plane,
  },
  {
    id: "wireless-communication",
    cardImage: unsplash("1717749789408-f6f73c9e6aac", 1200),
    panelImage: unsplash("1511233744044-194342066754", 1400),
    category: "Products",
    title: "Wireless Communication Equipment",
    description: "Secure radio and networking equipment for field and command use.",
    highlights: ["Portable, vehicle and base sets", "Matched to user specifications"],
    icon: Radio,
  },
  {
    id: "ew-systems",
    cardImage: unsplash("1775031478823-e415206e4d58", 1200),
    category: "Products",
    title: "EW Systems",
    description: "Electronic warfare systems that improve awareness of the signal environment.",
    highlights: ["Specialist manufacturers", "Technical evaluation support"],
    icon: Waypoints,
  },
  {
    id: "air-defence",
    cardImage: unsplash("1707236585778-cc1f5a0e3963", 1200),
    panelImage: unsplash("1590433333434-09df2b2a35a5", 1400),
    category: "Products",
    title: "Air Defence Systems",
    description: "Detection and protection systems for sites, units and airspace.",
    highlights: ["Trials coordination", "Lifecycle support planning"],
    icon: Radar,
  },
  {
    id: "radio-relay",
    cardImage: unsplash("1782055984204-43c6cdfb99b1", 1200),
    category: "Products",
    title: "Radio Relay (RR) Equipment",
    description: "Point-to-point links that extend dependable communications over distance.",
    highlights: ["Fixed and mobile options", "Integration coordination"],
    icon: RadioTower,
  },
  {
    id: "artillery-infantry",
    cardImage: unsplash("1763656447412-cacd245bb3a5", 1200),
    category: "Products",
    title: "Artillery, Infantry Weapons & Ammunition",
    description: "Equipment for authorised government customers from qualified manufacturers.",
    highlights: ["Authorised end users only", "Compliant documentation"],
    icon: Crosshair,
  },
  {
    id: "anti-tank",
    category: "Products",
    title: "Anti-Tank Weapons",
    description: "Anti-armour systems supplied through formal government procurement.",
    highlights: ["Authorised end users only", "Training coordination"],
    icon: Target,
  },
  {
    id: "armoured-carriers",
    panelImage: unsplash("1643941832709-8bcc227e3b1f", 1400),
    category: "Products",
    title: "Armoured Personnel Carriers",
    description: "Protected mobility for military, police and peacekeeping duties.",
    highlights: ["Role-specific configurations", "Spare parts planning"],
    icon: Truck,
  },
  {
    id: "naval-vessels",
    panelImage: unsplash("1708342421457-9c59f4843fe1", 1400),
    category: "Products",
    title: "Naval Vessels",
    description: "Patrol and support craft for coastal, riverine and offshore operations.",
    highlights: ["Shipyard liaison", "Delivery and acceptance support"],
    icon: Ship,
  },
  {
    id: "naval-weapons",
    category: "Products",
    title: "Naval Weapons",
    description: "Shipborne gun, missile and torpedo systems for authorised naval customers.",
    highlights: ["Authorised end users only", "Platform integration liaison"],
    icon: Anchor,
  },
  {
    id: "police-border-security",
    panelImage: unsplash("1618482914248-29272d021005", 1400),
    category: "Products",
    title: "Police & Border Security Equipment",
    description: "Protective, surveillance and operational equipment for law enforcement.",
    highlights: ["Personal protection", "Surveillance and patrol equipment"],
    icon: Siren,
  },
  {
    id: "special-forces",
    category: "Products",
    title: "Systems for Special Forces",
    description: "Specialised equipment selected for demanding operational roles.",
    highlights: ["Confidential handling", "Tailored sourcing"],
    icon: ShieldHalf,
  },
  {
    id: "local-representation",
    category: "Services",
    title: "Local Representation",
    description: "We act as the in-country agent for overseas manufacturers and suppliers.",
    highlights: ["Tender participation", "Support during trials and delivery"],
    icon: Handshake,
  },
  {
    id: "procurement-sourcing",
    category: "Services",
    title: "Procurement & Sourcing",
    description: "We identify, compare and negotiate with manufacturers against your specification.",
    highlights: ["Qualified suppliers", "Single point of contact"],
    icon: PackageSearch,
  },
  {
    id: "subcontracting",
    category: "Services",
    title: "Subcontracting Service",
    description: "Local subcontracting support for EPC contractors on infrastructure and systems projects.",
    highlights: ["Local coordination", "Project-based teams"],
    icon: HardHat,
  },
  {
    id: "after-sales",
    category: "Services",
    title: "After-Sales Support",
    description: "We keep manufacturers and end users connected long after handover.",
    highlights: ["Spare parts", "Training and maintenance coordination"],
    icon: Wrench,
  },
];

export const processSteps = [
  { title: "Understand", description: "We review your requirement, specification and timeline." },
  { title: "Source", description: "We shortlist qualified manufacturers and compare the options." },
  { title: "Deliver", description: "We manage documentation, trials, shipping and acceptance." },
  { title: "Support", description: "We coordinate training, spare parts and maintenance." },
];

/* ------------------------------------------------------------------ */
/* Clients                                                             */
/* ------------------------------------------------------------------ */

export type Client = {
  name: string;
  /** Path to the emblem inside /public. */
  logo: string;
};

/** The home page shows the first six. */
export const clients: Client[] = [
  { name: "Directorate General of Defence Purchase (DGDP)", logo: "/clients/dgdp.png" },
  { name: "Border Guard Bangladesh (BGB)", logo: "/clients/bgb.png" },
  { name: "Bangladesh Police", logo: "/clients/police.png" },
  { name: "Military Engineer Services (MES)", logo: "/clients/mes.png" },
  { name: "Bangladesh Coast Guard", logo: "/clients/coast-guard.png" },
  { name: "Bangladesh Rural Electrification Board", logo: "/clients/breb.png" },
  { name: "Bangladesh Air Force", logo: "/clients/air-force.png" },
  { name: "Bangladesh Ansar & VDP", logo: "/clients/ansar-vdp.png" },
  { name: "Bangladesh Army", logo: "/clients/army.png" },
  { name: "Bangladesh Chemical Industries Corporation (BCIC)", logo: "/clients/bcic.png" },
  { name: "Biman Bangladesh Airlines", logo: "/clients/biman.png" },
  { name: "Bangladesh Steel & Engineering Corporation (BSEC)", logo: "/clients/bsec.png" },
  { name: "Bangladesh Energy & Mineral Resources Division", logo: "/clients/energy-mineral.png" },
  { name: "Bangladesh Fire Service & Civil Defence", logo: "/clients/fire-service.png" },
  { name: "Local Government Engineering Department (LGED)", logo: "/clients/lged.png" },
  { name: "Bangladesh Navy", logo: "/clients/navy.png" },
  { name: "Rapid Action Battalion (RAB)", logo: "/clients/rab.png" },
  { name: "Bangladesh Railway", logo: "/clients/railway.png" },
  { name: "Bangladesh Roads & Highways", logo: "/clients/roads-highways.png" },
  { name: "Bangladesh Shipping Corporation", logo: "/clients/shipping.png" },
  { name: "Bangladesh Inland Water Transport Authority", logo: "/clients/biwta.png" },
  { name: "Petrobangla, Bangladesh Oil, Gas & Mineral Corporation", logo: "/clients/petrobangla.png" },
];

export type Testimonial = { quote: string; name: string; role: string };

/* PLACEHOLDER: replace with genuine, approved client feedback before launch. */
export const testimonials: Testimonial[] = [
  {
    quote: "Sample testimonial. Add a short comment here about how the team handled a requirement.",
    name: "Client name",
    role: "Designation, Organisation",
  },
  {
    quote: "Sample testimonial. Add a short comment here about product quality or delivery.",
    name: "Client name",
    role: "Designation, Organisation",
  },
  {
    quote: "Sample testimonial. Add a short comment here about support after delivery.",
    name: "Client name",
    role: "Designation, Organisation",
  },
];

export const industries: Feature[] = [
  { title: "Armed Forces", description: "Land, sea and air equipment and support.", icon: ShieldHalf },
  { title: "Law Enforcement", description: "Protective and operational equipment for police.", icon: Siren },
  { title: "Border & Coastal Security", description: "Patrol, surveillance and communications.", icon: Anchor },
  { title: "Public Infrastructure", description: "Engineering, power and EPC project support.", icon: HardHat },
];
