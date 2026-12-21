import Image from "next/image";
import styles from "./hero.module.css";

export function HeroPortrait() {
  return (
    <div className="relative mx-auto w-[clamp(6.5rem,18svh,10rem)] md:w-[82%]">
      <svg
        aria-hidden="true"
        className={styles.strings}
        viewBox="0 0 1200 620"
        fill="none"
        stroke="currentColor"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <path
            key={index}
            vectorEffect="non-scaling-stroke"
            d={`M0 ${270 + index * 58} C220 ${665 - index * 64} 340 ${70 + index * 56} 560 310 S824 ${660 - index * 78} 1200 ${30 + index * 42}`}
          />
        ))}
      </svg>
      <div className="relative aspect-square overflow-hidden rounded-full bg-card ring-1 ring-primary/35 ring-offset-6 ring-offset-background md:ring-offset-10">
        <div
          className={`${styles.portrait} relative size-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.025]`}
        >
          <Image
            src="/portrait.png"
            alt="Sebastian Magnucki"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1152px) 400px, (min-width: 768px) 37vw, 160px"
            className="object-cover"
          />
        </div>
      </div>
      <p className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-primary/20 bg-card px-4 py-2 text-xs font-medium whitespace-nowrap shadow-lg shadow-primary/10 md:py-3 md:text-sm">
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-primary ring-4 ring-primary/15"
        />
        Available for freelance work
      </p>
    </div>
  );
}
