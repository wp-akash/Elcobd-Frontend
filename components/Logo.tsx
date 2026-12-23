import Image from "next/image";

type LogoProps = { inverted?: boolean };

/** The inverted version is for navy backgrounds. `app/icon.svg` is the shield on its own. */
export default function Logo({ inverted = false }: LogoProps) {
  return (
    <Image
      src={inverted ? "/logo-white.svg" : "/logo.svg"}
      alt="ELCO Trade International"
      width={343}
      height={117}
      unoptimized
      loading="eager"
      className="h-12 w-auto shrink-0"
    />
  );
}
