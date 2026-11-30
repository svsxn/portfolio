import { CalendarIcon, UserIcon } from "lucide-react";

type Props = Pick<Project, "role" | "year">;

export function FeaturedProjectMeta({ role, year }: Props) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-6">
      <dl className="flex items-center gap-3">
        <UserIcon aria-hidden="true" className="size-5 text-muted-foreground" />
        <div>
          <dt className="text-xs font-medium text-primary">Role</dt>
          <dd className="text-sm">{role}</dd>
        </div>
      </dl>
      <span aria-hidden="true" className="h-10 w-px bg-border" />
      <dl className="flex items-center gap-3">
        <CalendarIcon
          aria-hidden="true"
          className="size-5 text-muted-foreground"
        />
        <div>
          <dt className="text-xs font-medium text-primary">Year</dt>
          <dd className="text-sm">{year}</dd>
        </div>
      </dl>
    </div>
  );
}
