import { AudioLines } from "lucide-react";
import * as motion from "motion/react-client";
import Image from "next/image";
import { createRevealVariants } from "@/lib/motion/reveal";
import { GuitarStrings } from "./guitar-strings";

const guitarReveal = createRevealVariants({ y: 24, duration: 0.7 });

export function AboutPersonal() {
  return (
    <div className="relative isolate overflow-clip rounded-3xl border border-emerald-900/30 bg-[#062622] text-white">
      <div className="relative z-10 p-6 max-md:pb-0 sm:p-9 md:w-3/5 lg:p-12">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-emerald-300 uppercase">
          <AudioLines aria-hidden="true" className="size-5" />
          Off the clock
        </p>
        <h3 className="mt-4 text-3xl font-bold tracking-[-0.04em] lg:text-4xl">
          A guitar within reach.
        </h3>
        <p className="mt-3 max-w-lg leading-relaxed text-pretty text-emerald-50/85">
          I’m learning to play my favorite rock, grunge and blues riffs. I built
          these six strings with JavaScript.
        </p>
        <GuitarStrings />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none relative aspect-[2/1] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[44%]"
      >
        <div className="absolute top-2/3 left-1/2 aspect-square w-[132%] -translate-1/2 rounded-full bg-[radial-gradient(circle,#2b9479_0%,transparent_68%)] md:top-1/2 md:w-[150%]" />
        <div className="absolute top-2/3 left-1/2 aspect-square w-[98%] -translate-1/2 rounded-full bg-[repeating-radial-gradient(circle,transparent_0_13px,#a7f3d027_13px_14px)] md:top-1/2 md:w-[110%]" />
        <motion.div
          data-reveal
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={guitarReveal}
          className="absolute top-2 -right-[3%] w-[96%] md:top-auto md:-right-[6%] md:-bottom-[5%] md:w-[110%] lg:-bottom-[10%] lg:w-[122%]"
        >
          <Image
            src="/guitar.png"
            alt=""
            width={1536}
            height={1024}
            sizes="(min-width: 1152px) 535px, (min-width: 768px) 48vw, 100vw"
            className="h-auto w-full"
          />
        </motion.div>
      </div>
    </div>
  );
}
