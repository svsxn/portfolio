import { Separator } from "../../ui/separator";
import { ModeToggle } from "../../theme/mode-toggle";
import { externalLinks } from "../external-links";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

export function Actions() {
  return (
    <div className="flex items-center gap-4">
      <div className="flex gap-2">
        {externalLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label=""
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "size-9 rounded-xl text-muted-foreground hover:bg-primary/10 hover:text-foreground",
            )}
          >
            {item.svg}
          </a>
        ))}
      </div>
      <Separator orientation="vertical" />
      <ModeToggle />
    </div>
  );
}
