export function Eyebrow({ label }: { label: string }) {
  return (
    <p className="mb-2 flex items-center gap-2.5 text-[0.68rem] font-bold tracking-[0.22em] text-primary uppercase sm:text-xs md:mb-7">
      <svg
        aria-hidden="true"
        width="23"
        height="16"
        viewBox="0 0 23 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M1 7v2 M5 4v8 M9 1v14 M13 5v6 M17 3v10 M21 7v2" />
      </svg>
      {label}
    </p>
  );
}
