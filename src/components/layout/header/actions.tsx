import { Separator } from "../../ui/separator";
import { ModeToggle } from "../../theme/mode-toggle";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { externalLinks } from "@/data/header";

export function HeaderActions() {
  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <div className="flex gap-1 sm:gap-2">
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
      <Separator orientation="vertical" />
      <ModeToggle />
    </div>
  );
}
