"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** The shield from `public/logo-white.svg`: the outer line, then its two inner gaps. */
const outlines = [
  "M496 64 875 229V390L471 639 420 601 814 353V268L496 130 176 268V603L242 562V312L496 204 744 317 303 592C305 625 325 650 350 669L490 776 871 509V610C871 690 825 765 755 817L490 1010 215 808C150 760 115 690 115 600V229Z",
  "M303 352V521L616 325 496 271Z",
  "M189 664C203 700 225 735 262 763L490 936 725 764C775 725 803 680 804 627L490 851 305 712C275 690 255 665 248 630Z",
];

/** Set once the first loading screen has finished; later ones play faster. */
let siteOpened = false;
const pageChangeSpeed = 1.5;

/**
 * Covers the page when the site opens and on every move to another page. The
 * key restarts it together with the new page, so the page never flashes first.
 */
export default function Loader() {
  return <LoadingScreen key={usePathname()} />;
}

/**
 * The shield draws itself and fills with colour, the name slides out, then the
 * logo pulses until the page has loaded. The CSS hides it after five seconds
 * whatever happens, so a slow image or missing JavaScript cannot block the site.
 */
function LoadingScreen() {
  const [done, setDone] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    // The pulse never ends, so it is left out.
    const animations = (logoRef.current?.getAnimations({ subtree: true }) ?? []).filter(
      (animation) => animation.effect?.getComputedTiming().endTime !== Infinity,
    );
    if (siteOpened) animations.forEach((animation) => animation.updatePlaybackRate(pageChangeSpeed));
    const drawn = animations.map((animation) => animation.finished);

    Promise.allSettled([loaded, ...drawn]).then(() => {
      if (!active) return;
      siteOpened = true;
      setDone(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="loader" data-done={done || undefined} aria-hidden="true">
      <div ref={logoRef} className="loader-logo relative aspect-[343/117] w-64 sm:w-96">
        {/* The shield in this file stays hidden; the SVG on top draws it instead. */}
        <Image src="/logo-white.svg" alt="" fill unoptimized loading="eager" className="loader-text" />
        <svg viewBox="20 20 343 117" className="absolute inset-0 size-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="loader-shield" gradientUnits="userSpaceOnUse" x1="250" y1="130" x2="700" y2="940">
              <stop stopColor="#8cc4f5" />
              <stop offset="0.5" stopColor="#6aa5e6" />
              <stop offset="1" stopColor="#4c86d6" />
            </linearGradient>
          </defs>
          <g transform="translate(5.8 12.1) scale(.1237)">
            <path d={outlines.join("")} className="loader-fill" fill="url(#loader-shield)" fillRule="evenodd" />
            {outlines.map((d) => (
              <path key={d} d={d} pathLength={1} className="loader-line" stroke="url(#loader-shield)" strokeWidth="8" />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
