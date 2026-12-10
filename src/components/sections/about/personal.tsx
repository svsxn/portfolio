import type { AboutContent } from "@/data/about/index";
import Image from "next/image";

type Props = {
  data: AboutContent["personal"];
};

export function AboutPersonal({ data }: Props) {
  const Icon = data.icon;

  return (
    <div className="space-y-6 lg:space-y-8 lg:border-t lg:pt-8">
      <div className="relative isolate overflow-hidden rounded-2xl border bg-card p-4 shadow-lg sm:p-6">
        <div className="absolute -top-12 left-1/3 h-40 w-120 rounded-full bg-primary/13 blur-3xl" />
        <Image
          src="/guitar.png"
          alt=""
          width={2148}
          height={732}
          sizes="(max-width: 1023px) 35vw, 420px"
          className="pointer-events-none absolute -right-12 -bottom-10 h-auto w-[72%] max-w-90 object-contain object-bottom-right opacity-80 lg:-right-24 lg:w-[min(38%,420px)]"
        />
        <div className="relative z-10 flex items-start gap-4 pb-[clamp(5rem,28vw,12rem)] lg:items-center lg:gap-8 lg:pr-[clamp(16rem,20%,38rem)] lg:pb-0">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Icon
                aria-hidden="true"
                strokeWidth={1}
                className="hidden size-12 shrink-0 text-primary sm:block"
              />
              <div>
                <span className="text-[0.68rem] font-bold tracking-[0.22em] text-primary uppercase sm:text-xs">
                  {data.eyebrow}
                </span>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {data.title}
                </h3>
              </div>
            </div>
            <p className="text-sm leading-snug text-muted-foreground sm:text-base">
              {data.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
