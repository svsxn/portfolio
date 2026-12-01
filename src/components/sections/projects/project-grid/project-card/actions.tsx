import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { ExternalLink } from "lucide-react";

type Props = Pick<Project, "liveUrl" | "githubUrl">;

export function ProjectCardActions({ liveUrl, githubUrl }: Props) {
  return (
    <div className="mt-auto flex items-center gap-3 pt-3">
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "sm" }), "rounded-m h-10 px-3")}
        >
          Live Demo
          <ExternalLink
            aria-hidden="true"
            strokeWidth={2.2}
            className="size-3.5"
          />
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View source code on GitHub"
          title="View source on GitHub"
          className={cn(
            buttonVariants({ variant: "outline", size: "icon" }),
            "size-10 rounded-md bg-background/40",
          )}
        >
          <span
            aria-hidden="true"
            className="size-4 bg-foreground mask-[url('/icons/header/github.svg')] mask-contain mask-center mask-no-repeat"
          />
        </a>
      )}
    </div>
  );
}
