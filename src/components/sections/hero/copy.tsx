import { Terminal } from "lucide-react";
import styles from "./hero.module.css";

export function HeroCopy() {
  return (
    <>
      <p
        className={`${styles.role} mb-4 flex items-center justify-center gap-2 text-xs font-bold tracking-[0.18em] text-primary uppercase md:mb-6 md:justify-start`}
      >
        <Terminal aria-hidden="true" className="size-5" strokeWidth={2.5} />
        Full-stack developer
      </p>
      <h1
        id="hero-title"
        className="text-[clamp(3.2rem,14vw,4.5rem)] leading-[0.96] font-bold tracking-[-0.06em] md:text-[clamp(4rem,8.5vw,6.25rem)]"
      >
        <span className={styles.line}>
          <span>Sebastian</span>
        </span>{" "}
        <span className={styles.line}>
          <span>
            Magnucki
            <span aria-hidden="true" className="text-primary">
              .
            </span>
          </span>
        </span>
      </h1>
      <p
        className={`${styles.description} mt-4 max-w-[44ch] text-base leading-relaxed text-balance text-foreground/80 max-md:mx-auto md:mt-7 lg:text-lg`}
      >
        I design and build websites, dashboards, and custom web apps with
        Next.js and Supabase.
      </p>
    </>
  );
}
