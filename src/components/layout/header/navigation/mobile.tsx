import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigationItems } from "@/data/header";

export default function MobileNavigation() {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger
          aria-label="Open navigation menu"
          className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Menu className="size-4" aria-hidden="true" />
        </SheetTrigger>
        <SheetContent
          side="right"
          className="w-[min(85vw,22rem)] border-l border-border bg-background px-6 py-5"
        >
          <SheetHeader className="border-b border-border px-0 pt-0 pb-5">
            <SheetTitle className="text-base font-semibold">
              Navigation
            </SheetTitle>
            <SheetDescription className="sr-only">
              Navigate to different sections of the website.
            </SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navigationItems.map((item) => (
              <SheetClose
                key={item.href}
                nativeButton={false}
                render={
                  <Link
                    href={item.href}
                    className="border-b border-border/70 py-4 text-sm font-medium text-muted-foreground transition-colors last:border-b-0 hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
                  >
                    {item.label}
                  </Link>
                }
              />
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
