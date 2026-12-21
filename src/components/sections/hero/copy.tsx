import { Eyebrow } from "@/components/ui/eyebrow";

export function HeroCopy() {
  return (
    <div className="max-w-2xl md:w-full">
      <Eyebrow label="Full-stack developer" detail="Next.js & Supabase" />
      <h1 className="max-w-[9ch] text-[3.35rem] leading-[0.9] font-bold tracking-[-0.055em] text-balance text-foreground sm:text-6xl md:text-[4rem] lg:text-[5.4rem]">
        Sebastian Magnucki
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-foreground/80 sm:mt-8 sm:text-lg sm:leading-8">
        I build full-stack web applications with Next.js and Supabase, focusing
        on polished interfaces, reliable data flows, and maintainable
        architecture.
      </p>
    </div>
  );
}
