export function FooterBadge() {
  return (
    <div className="flex w-fit items-center gap-2 rounded-full border border-primary/50 bg-linear-to-b from-background/85 to-primary/20 px-4 py-2.5 text-xs font-medium text-foreground/90 shadow-xl backdrop-blur-md">
      <span className="size-2 shrink-0 rounded-full bg-primary shadow-[0_0_12px] shadow-primary/80" />
      <span className="whitespace-nowrap">
        Available for freelance projects
      </span>
    </div>
  );
}
