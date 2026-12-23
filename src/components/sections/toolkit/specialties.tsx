import { specialties } from "@/data/toolkit";

export function Specialties() {
  return (
    <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-10 lg:mt-14 lg:gap-16">
      {specialties.map(({ title, description, icon: Icon, groups }) => (
        <div key={title} data-reveal="item" className="flex flex-col">
          <h3 className="flex items-center gap-3 text-2xl font-bold tracking-[-0.035em]">
            <Icon aria-hidden="true" className="size-6 text-primary" />
            {title}
          </h3>
          <p className="mt-3 mb-5 flex-1 text-[15px] leading-relaxed text-pretty text-muted-foreground">
            {description}
          </p>
          <dl className="divide-y border-y">
            {groups.map(({ label, tools }) => (
              <div
                key={label}
                className="grid gap-1 py-3 text-sm sm:grid-cols-[8rem_1fr] md:grid-cols-1 lg:grid-cols-[8rem_1fr]"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium text-balance">{tools.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
