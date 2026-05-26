import { Links } from "@/data/contact";
import SocialLink from "./link";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

type Props = {
  className?: string;
};

export default function Connect({ className }: Props) {
  return (
    <div className={cn("sm:mt-12", className)}>
      <Separator />
      <div className="mt-6 flex items-center gap-12 sm:gap-16">
        <span className="text-muted-foreground text-xs font-medium uppercase">
          Connect
        </span>
        <div className="flex gap-8 sm:gap-10">
          {Links.map((link) => (
            <div key={link.href}>
              <SocialLink {...link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
