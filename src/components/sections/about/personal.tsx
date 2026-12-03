import { aboutContent } from "@/data/about";
import Image from "next/image";

// export function AboutBackground() {
//   return (

// }

export function AboutPersonal() {
  const { personal } = aboutContent;
  const Icon = personal.icon;

  return (
    <div className="space-y-6 border-t pt-6 lg:space-y-8 lg:pt-8">
      <div className="relative isolate overflow-hidden rounded-lg border bg-card p-4 sm:p-6">
        <div className="absolute -top-12 left-1/3 z-0 size-80 rounded-full bg-primary/13 blur-3xl" />
        <Image
          src="/guitar.png"
          alt=""
          width={2148}
          height={732}
          sizes="(max-width: 1023px) 35vw, 420px"
          className="pointer-events-none absolute -right-12 -bottom-10 z-0 h-auto w-[72%] max-w-90 object-contain object-bottom-right opacity-80 lg:-right-24 lg:w-[min(38%,420px)]"
        />
        <div className="relative z-10 flex items-start gap-4 pb-[clamp(5rem,28vw,12rem)] lg:items-center lg:gap-8 lg:pr-[clamp(16rem,20%,38rem)] lg:pb-0">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Icon
              aria-hidden="true"
              strokeWidth={1}
              className="size-10 text-primary sm:size-12"
            />
          </div>
          <div className="space-y-1 border-l pl-4 sm:pl-8">
            <h3 className="text-lg font-semibold tracking-tight">
              {personal.title}
            </h3>
            <p className="text-sm leading-snug text-muted-foreground sm:text-base">
              {personal.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
