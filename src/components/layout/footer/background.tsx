import Image from "next/image";

export function FooterBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none"
    >
      <div className="absolute top-0 left-1/4 size-56 rounded-full bg-primary/13 blur-3xl sm:size-64 lg:size-72" />
      <Image
        src="/decorations/dots.svg"
        alt=""
        width={208}
        height={106}
        className="absolute right-0 bottom-32 w-32 opacity-60 sm:-right-8 sm:bottom-24"
      />
    </div>
  );
}
