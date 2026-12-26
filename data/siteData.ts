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

// PDF in /public. Every company profile button opens it.
export const companyProfileUrl = "/elcobd_company_profile.pdf";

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

// PLACEHOLDER: replace the Facebook and YouTube links with the company's
// own pages, or delete the lines that are not needed.
export const socialLinks: { name: BrandName; label: string; href: string }[] = [
  { name: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/elco-trade-international" },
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
  partnership: {
    src: unsplash("1672380135241-c024f7fbfa13", 2000),
    alt: "Business partners in suits shaking hands over documents",
  },
  // PLACEHOLDER: avatar in /public. Swap for a CEO photo, or set to null to show a neutral placeholder.
  ceoPortrait: "/ceo-avatar.svg" as string | null,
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

/* Flags are 3:2 SVG files in /public/flags. */
export const principalCountries = [
  /* North America */
  { name: "USA", flag: "/flags/usa.svg" },
  { name: "Canada", flag: "/flags/canada.svg" },
  /* Europe */
  { name: "Albania", flag: "/flags/albania.svg" },
  { name: "Andorra", flag: "/flags/andorra.svg" },
  { name: "Austria", flag: "/flags/austria.svg" },
  { name: "Belarus", flag: "/flags/belarus.svg" },
  { name: "Belgium", flag: "/flags/belgium.svg" },
  { name: "Bosnia and Herzegovina", flag: "/flags/bosnia-and-herzegovina.svg" },
  { name: "Bulgaria", flag: "/flags/bulgaria.svg" },
  { name: "Croatia", flag: "/flags/croatia.svg" },
  { name: "Cyprus", flag: "/flags/cyprus.svg" },
  { name: "Czechia", flag: "/flags/czechia.svg" },
  { name: "Denmark", flag: "/flags/denmark.svg" },
  { name: "Estonia", flag: "/flags/estonia.svg" },
  { name: "Finland", flag: "/flags/finland.svg" },
  { name: "France", flag: "/flags/france.svg" },
  { name: "Germany", flag: "/flags/germany.svg" },
  { name: "Greece", flag: "/flags/greece.svg" },
  { name: "Hungary", flag: "/flags/hungary.svg" },
  { name: "Iceland", flag: "/flags/iceland.svg" },
  { name: "Ireland", flag: "/flags/ireland.svg" },
  { name: "Italy", flag: "/flags/italy.svg" },
  { name: "Kosovo", flag: "/flags/kosovo.svg" },
  { name: "Latvia", flag: "/flags/latvia.svg" },
  { name: "Liechtenstein", flag: "/flags/liechtenstein.svg" },
  { name: "Lithuania", flag: "/flags/lithuania.svg" },
  { name: "Luxembourg", flag: "/flags/luxembourg.svg" },
  { name: "Malta", flag: "/flags/malta.svg" },
  { name: "Moldova", flag: "/flags/moldova.svg" },
  { name: "Monaco", flag: "/flags/monaco.svg" },
  { name: "Montenegro", flag: "/flags/montenegro.svg" },
  { name: "Netherlands", flag: "/flags/netherlands.svg" },
  { name: "North Macedonia", flag: "/flags/north-macedonia.svg" },
  { name: "Norway", flag: "/flags/norway.svg" },
  { name: "Poland", flag: "/flags/poland.svg" },
  { name: "Portugal", flag: "/flags/portugal.svg" },
  { name: "Romania", flag: "/flags/romania.svg" },
  { name: "Russia", flag: "/flags/russia.svg" },
  { name: "San Marino", flag: "/flags/san-marino.svg" },
  { name: "Serbia", flag: "/flags/serbia.svg" },
  { name: "Slovakia", flag: "/flags/slovakia.svg" },
  { name: "Slovenia", flag: "/flags/slovenia.svg" },
  { name: "Spain", flag: "/flags/spain.svg" },
  { name: "Sweden", flag: "/flags/sweden.svg" },
  { name: "Switzerland", flag: "/flags/switzerland.svg" },
  { name: "Ukraine", flag: "/flags/ukraine.svg" },
  { name: "United Kingdom", flag: "/flags/united-kingdom.svg" },
  { name: "Vatican City", flag: "/flags/vatican-city.svg" },
  /* Rest of the world */
  { name: "Singapore", flag: "/flags/singapore.svg" },
  { name: "UAE", flag: "/flags/uae.svg" },
];

export type Stat = { value: number; suffix?: string; label: string };

export const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Years of experience" },
  { value: 22, label: "Client organisations" },
  { value: 12, label: "Business areas" },
  { value: principalCountries.length, label: "Principal countries" },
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
    description: `Working relationships with manufacturers across ${principalCountries.length} countries on three continents.`,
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
  { name: "Directorate General of Defence Purchase (DGDP)", logo: "/clients/dgdp.svg" },
  { name: "Border Guard Bangladesh (BGB)", logo: "/clients/bgb.svg" },
  { name: "Bangladesh Police", logo: "/clients/police.svg" },
  { name: "Military Engineer Services (MES)", logo: "/clients/mes.svg" },
  { name: "Bangladesh Coast Guard", logo: "/clients/coast-guard.svg" },
  { name: "Bangladesh Rural Electrification Board", logo: "/clients/breb.svg" },
  { name: "Bangladesh Air Force", logo: "/clients/air-force.svg" },
  { name: "Bangladesh Ansar & VDP", logo: "/clients/ansar-vdp.svg" },
  { name: "Bangladesh Army", logo: "/clients/army.svg" },
  { name: "Bangladesh Chemical Industries Corporation (BCIC)", logo: "/clients/bcic.svg" },
  { name: "Biman Bangladesh Airlines", logo: "/clients/biman.svg" },
  { name: "Bangladesh Steel & Engineering Corporation (BSEC)", logo: "/clients/bsec.svg" },
  { name: "Bangladesh Energy & Mineral Resources Division", logo: "/clients/energy-mineral.svg" },
  { name: "Bangladesh Fire Service & Civil Defence", logo: "/clients/fire-service.svg" },
  { name: "Local Government Engineering Department (LGED)", logo: "/clients/lged.svg" },
  { name: "Bangladesh Navy", logo: "/clients/navy.svg" },
  { name: "Rapid Action Battalion (RAB)", logo: "/clients/rab.svg" },
  { name: "Bangladesh Railway", logo: "/clients/railway.svg" },
  { name: "Bangladesh Roads & Highways", logo: "/clients/roads-highways.svg" },
  { name: "Bangladesh Shipping Corporation", logo: "/clients/shipping.svg" },
  { name: "Bangladesh Inland Water Transport Authority", logo: "/clients/biwta.svg" },
  { name: "Petrobangla, Bangladesh Oil, Gas & Mineral Corporation", logo: "/clients/petrobangla.svg" },
];

export type Testimonial = { quote: string; name: string; role: string };

/* Set to true to show the client feedback section on the Our Clients page. */
export const showTestimonials: boolean = false;

/* PLACEHOLDER: replace with genuine, approved client feedback before showing it. */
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
