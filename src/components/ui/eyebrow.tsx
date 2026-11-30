type Props = {
  label: string;
  detail?: string;
  showDot?: boolean;
};

export function Eyebrow({ label, detail, showDot = true }: Props) {
  return (
    <p className="mb-2 flex items-center gap-2 text-[0.68rem] font-bold tracking-[0.22em] text-muted-foreground uppercase sm:gap-3 sm:text-xs md:mb-7">
      {showDot && (
        <span
          aria-hidden="true"
          className="size-2 shrink-0 rounded-full bg-primary shadow-[0_0_18px_--alpha(var(--primary)/90%)]"
        />
      )}
      <span className="text-primary">{label}</span>
      {detail && (
        <>
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px shrink-0 bg-border sm:block"
          />

          <span className="hidden text-muted-foreground sm:inline">
            {detail}
          </span>
        </>
      )}
    </p>
  );
}
