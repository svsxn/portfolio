import type { ToolkitContent } from "@/data/toolkit";

type Props = {
  data: Omit<ToolkitContent["coreStack"], "technologies">;
};

export function ToolkitCoreStackHeader({ data }: Props) {
  const Icon = data.icon;

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_auto] gap-x-3 gap-y-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:grid-rows-1 sm:gap-x-4 sm:gap-y-0">
      <div className="col-start-1 row-start-1 flex h-12 w-14 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
        <Icon aria-hidden="true" className="size-6 text-primary sm:size-8" />
      </div>
      <div className="col-span-2 col-start-1 row-start-2 min-w-0 sm:col-span-1 sm:col-start-2 sm:row-start-1">
        <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
          {data.title}
        </h3>
        <p className="text-sm leading-snug text-muted-foreground sm:text-base">
          {data.description}
        </p>
      </div>
      <span className="col-start-2 row-start-1 inline-flex size-fit shrink-0 items-center self-start justify-self-end rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-bold tracking-widest text-primary uppercase sm:col-start-3">
        {data.badge}
      </span>
    </div>
  );
}
