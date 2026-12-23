type LogoProps = { inverted?: boolean };

export default function Logo({ inverted = false }: LogoProps) {
  return (
    <span className={`flex items-center gap-2.5 ${inverted ? "text-white" : "text-navy"}`}>
      <svg viewBox="0 0 40 44" className="h-11 w-10 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M20 2 37 8v14c0 10-7 16.500-17 20C10 38.500 3 32 3 22V8Z"
          className={inverted ? "stroke-steel-light" : "stroke-steel"}
          strokeWidth="3"
        />
        <path d="M30 12 11 19v5l19-7M30 22l-19 7" stroke="currentColor" strokeWidth="3" />
      </svg>
      <span className="leading-none">
        <span className="block font-sans text-[1.7rem] font-semibold tracking-tight">ELCO</span>
        <span className="mt-0.5 block text-[0.68rem] whitespace-nowrap font-medium opacity-80">
          Trade International
        </span>
      </span>
    </span>
  );
}
