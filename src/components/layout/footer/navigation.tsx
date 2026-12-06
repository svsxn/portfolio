import Link from "next/link";
import { navigationItems } from "@/data/header";

export function FooterNavigation() {
  return (
    <nav aria-label="Footer navigation" className="min-w-0 space-y-4 sm:pr-10">
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-3 w-0.5 rounded-full bg-primary"
        />
        <h3 className="text-[11px] font-semibold tracking-[0.15em] text-muted-foreground uppercase">
          Navigation
        </h3>
      </div>
      <ul className="ml-2 space-y-2">
        {navigationItems.map(({ label, href, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="group inline-flex items-center gap-2.5 text-sm text-nowrap underline-offset-4 transition-colors duration-200 hover:text-primary focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Icon
                aria-hidden="true"
                className="size-4.5 shrink-0 transition-colors duration-200 group-hover:text-primary"
                strokeWidth={1.7}
              />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
