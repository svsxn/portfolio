import Link from "next/link";
import Image from "next/image";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { externalLinks, navItems } from "@/data/header";

export default function Footer() {
  return (
    <footer className="mt-32 h-80 border-t bg-card">
      <div className="mx-auto flex h-full items-end justify-between px-6 py-8 md:max-w-6xl">
        <Link
          href="#hero"
          aria-label="Go to hero section"
          className="transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Image src="/logo.svg" alt="Logo" width={84} height={46} priority />
        </Link>
        <div className="flex flex-col items-end gap-4">
          <div className="flex gap-2">
            {externalLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "size-9 rounded-md text-muted-foreground hover:bg-primary/10",
                )}
              >
                <span
                  aria-hidden="true"
                  className="size-4 bg-current"
                  style={{
                    mask: `url(${item.icon}) center / contain no-repeat`,
                    WebkitMask: `url(${item.icon}) center / contain no-repeat`,
                  }}
                />
              </a>
            ))}
          </div>
          <div className="flex flex-col items-end gap-4 sm:flex-row sm:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
