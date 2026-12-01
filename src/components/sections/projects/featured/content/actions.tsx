import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { ExternalLinkIcon } from "lucide-react";

type Props = Pick<Project, "liveUrl" | "githubUrl">;

export function FeaturedProjectActions({ liveUrl, githubUrl }: Props) {
  const primaryClassName = cn(
    buttonVariants({ size: "sm" }),
    "h-11 rounded-md border-none px-5 font-bold shadow-[0_0_0_1px_--alpha(var(--foreground)/8%),0_18px_40px_--alpha(var(--primary)/18%)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_--alpha(var(--foreground)/10%),0_25px_60px_--alpha(var(--primary)/30%)] hover:brightness-110 sm:h-10",
  );

  const secondaryClassName = cn(
    buttonVariants({ variant: "outline", size: "sm" }),
    "h-11 rounded-md bg-card/60 px-5 font-bold hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 sm:h-10",
  );

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={primaryClassName}
        >
          Live Demo
          <ExternalLinkIcon
            aria-hidden="true"
            strokeWidth={2.5}
            className="ml-1 size-4"
          />
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryClassName}
        >
          <span
            aria-hidden="true"
            className="mr-1 size-4 shrink-0 bg-current [mask-image:url('/icons/header/github.svg')] mask-contain mask-center mask-no-repeat"
          />
          GitHub
        </a>
      )}
    </div>
  );
}
