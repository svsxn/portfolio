import { navigationItems } from "@/data/header";
import Link from "next/link";

export function DesktopNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex"
    >
      {navigationItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="group relative transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {item.label}
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-200 group-hover:scale-x-100" />
        </Link>
      ))}
    </nav>
  );
}
