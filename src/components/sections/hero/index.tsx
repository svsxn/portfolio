import { HeroActions } from "./actions";
import { HeroBackground } from "./background";
import { HeroCopy } from "./copy";
import { HeroHighlights } from "./highlights";
import { HeroPortrait } from "./portrait";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate scroll-mt-18"
    >
      <HeroBackground />
      <div className="mx-auto flex min-h-[min(100svh-73px,58rem)] max-w-6xl flex-col justify-center px-6 pt-[clamp(1.5rem,4.5svh,2.5rem)] pb-8 md:min-h-[min(100svh-73px,90vw,58rem)] md:pt-16 md:pb-10">
        <div className="grid items-center gap-10 max-md:justify-items-center md:flex-1 md:grid-cols-[1.2fr_1fr] md:gap-8">
          <div className="max-md:row-start-2 max-md:text-center">
            <HeroCopy />
            <HeroActions />
          </div>
          <HeroPortrait />
        </div>
        <HeroHighlights />
      </div>
    </section>
  );
}
