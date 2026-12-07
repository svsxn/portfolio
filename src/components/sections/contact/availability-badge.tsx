export function ContactAvailabilityBadge() {
  return (
    <div className="flex w-fit items-center gap-2 rounded-full border bg-background/85 px-4 py-2.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-md">
      <span className="size-2 shrink-0 rounded-full bg-primary shadow-[0_0_12px_--alpha(var(--primary)/80%)]" />
      Available for freelance projects
    </div>
  );
}
