import Image from "next/image";
import { User } from "lucide-react";
import { ceo, images } from "@/data/siteData";

type CeoPortraitProps = { sizes: string; className?: string };

/** Shows the CEO photo or avatar, or a neutral placeholder when none is set in siteData. */
export default function CeoPortrait({ sizes, className = "" }: CeoPortraitProps) {
  return (
    <div className={`relative grid place-items-center overflow-hidden bg-linear-to-br from-steel to-navy ${className}`}>
      {images.ceoPortrait ? (
        <Image
          src={images.ceoPortrait}
          alt={`${ceo.name}, ${ceo.designation}`}
          fill
          sizes={sizes}
          quality={85}
          className="object-cover object-top"
        />
      ) : (
        <User className="size-2/5 text-white/40" strokeWidth={0.75} aria-hidden="true" />
      )}
    </div>
  );
}
