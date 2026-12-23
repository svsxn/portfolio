import { Pause, Play } from "lucide-react";
import Image from "next/image";
import styles from "./hero.module.css";

export function HeroPortrait() {
  return (
    <div className="relative mx-auto w-[clamp(6.5rem,18svh,10rem)] md:w-[82%]">
      <svg
        data-loop
        aria-hidden="true"
        className={styles.strings}
        viewBox="0 0 1200 620"
        fill="none"
        stroke="currentColor"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <path
            key={index}
            style={{ animationDelay: `-${index * 0.62}s` }}
            vectorEffect="non-scaling-stroke"
            d={`M0 ${270 + index * 58} C220 ${665 - index * 64} 340 ${70 + index * 56} 560 310 S824 ${660 - index * 78} 1200 ${30 + index * 42}`}
          />
        ))}
      </svg>
      <div
        className={`${styles.frame} relative aspect-square overflow-hidden rounded-full bg-card ring-1 ring-primary/35 ring-offset-6 ring-offset-background md:ring-offset-10`}
      >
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
      <label
        className={`${styles.control} absolute top-[14.65%] left-[85.35%] grid size-11 -translate-1/2 cursor-pointer place-items-center rounded-full text-foreground/80 hover:text-primary motion-reduce:hidden`}
      >
        <input
          type="checkbox"
          className="peer absolute inset-0 size-full cursor-pointer opacity-0"
          aria-label="Pause animated guitar strings"
        />
        <span className="pointer-events-none grid size-8 place-items-center rounded-full border border-primary/30 bg-card shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring md:size-9 peer-checked:[&>svg:first-child]:hidden peer-checked:[&>svg:last-child]:block">
          <Pause className="size-3.5 fill-current" aria-hidden="true" />
          <Play className="hidden size-3.5 fill-current" aria-hidden="true" />
        </span>
      </label>
      <p
        className={`${styles.availability} absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-primary/20 bg-card px-4 py-2 text-xs font-medium whitespace-nowrap shadow-lg shadow-primary/10 md:py-3 md:text-sm`}
      >
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-primary ring-4 ring-primary/15"
        />
        Available for freelance work
      </p>
    </div>
  );
}
