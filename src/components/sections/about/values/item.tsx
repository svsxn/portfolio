type Props = {
  value: AboutValue;
};

export function AboutValueItem({ value }: Props) {
  const Icon = value.icon;

  return (
    <article className="flex gap-5 border-t first:border-t-0 max-lg:py-5 first:max-lg:pt-0 lg:border-t-0 lg:px-7 lg:py-0 first:lg:pl-0 last:lg:pr-0">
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
