import type { ToolkitContent } from "@/data/Toolkit";

type Props = {
  data: Omit<ToolkitContent["engineeringExpertise"], "columns">;
};

export function ToolkitEngineeringExpertiseHeader({ data }: Props) {
  const Icon = data.icon;

  return (
    <div className="flex items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon aria-hidden="true" className="size-5 text-primary sm:size-6" />
      </div>
      <div className="flex min-w-0 flex-col gap-0.5">
        <h3 className="text-sm font-semibold">{data.title}</h3>
        <p className="truncate text-xs text-muted-foreground">
          {data.description}
        </p>
      </div>
    </div>
  );
}
