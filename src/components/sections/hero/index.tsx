import { HeroActions } from "./actions";
import { HeroBackground } from "./background";
import { HeroCopy } from "./copy";
import { HeroHighlights } from "./highlights";
import { HeroPortrait } from "./portrait";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate scroll-mt-18 overflow-visible"
    >
      <HeroBackground />
      <div className="mx-auto grid min-h-[calc(100svh-72px)] w-full max-w-6xl grid-cols-1 content-center items-center gap-y-7 px-6 pt-8 pb-12 md:pt-16 md:pb-16 lg:grid-cols-[minmax(0,1fr)_430px] lg:gap-x-8 lg:gap-y-5">
        <div className="lg:col-start-1 lg:row-start-1">
          <HeroCopy />
        </div>
        <div className="lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center">
          <HeroPortrait />
        </div>
        <div className="motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in motion-safe:slide-in-from-bottom-2 lg:col-start-1 lg:row-start-2">
          <HeroActions />
        </div>
        <div className="lg:col-start-1 lg:row-start-3">
          <HeroHighlights />
        </div>
      </div>
    </section>
  );
}
