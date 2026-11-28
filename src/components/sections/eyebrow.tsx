import { cn } from "cn";

type Props = {
  primaryText: string;
  secondaryText?: string;
  hideDot?: boolean;
};

export default function Eyebrow({
  primaryText,
  secondaryText,
  hideDot,
}: Props) {
  return (
    <div className="mb-6 flex items-center gap-3 text-[0.68rem] font-bold tracking-[0.22em] text-muted-foreground uppercase sm:text-xs md:mb-7">
      <span
        className={cn("inline-flex items-center", !hideDot && "gap-2 sm:gap-3")}
      >
        {!hideDot && (
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-primary shadow-[0_0_18px_--alpha(var(--primary)/90%)]"
          />
        )}
        <span className="text-primary">{primaryText}</span>
      </span>
      {secondaryText && (
        <>
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px shrink-0 bg-border sm:inline-block"
          />

          <span className="hidden text-muted-foreground sm:inline">
            {secondaryText}
          </span>
        </>
      )}
    </div>
  );
}
