type Props = {
  value: AboutValue;
};

export function AboutValueItem({ value }: Props) {
  const Icon = value.icon;

  return (
    <article className="flex gap-5">
      <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon aria-hidden="true" className="size-7 text-primary" />
      </div>
      <div className="min-w-0 space-y-2">
        <h4 className="text-lg font-semibold tracking-tight">{value.title}</h4>
        <p className="text-sm leading-6 text-muted-foreground sm:text-base">
          {value.description}
        </p>
      </div>
    </article>
  );
}
