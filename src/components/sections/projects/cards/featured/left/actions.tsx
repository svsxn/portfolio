import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { ExternalLinkIcon } from "lucide-react";
import Link from "next/link";

type Props = {
  liveUrl?: string;
  githubUrl?: string;
  classname?: string;
};

export default function Actions({ liveUrl, githubUrl, classname }: Props) {
  const primaryClassName = cn(
    buttonVariants({ size: "sm" }),
    "h-11 rounded-md border-none px-5 font-bold shadow-[0_0_0_1px_--alpha(var(--foreground)/8%),0_18px_40px_--alpha(var(--primary)/18%)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_--alpha(var(--foreground)/10%),0_25px_60px_--alpha(var(--primary)/30%)] hover:brightness-110 sm:h-10",
  );

  const secondaryClassName = cn(
    buttonVariants({ variant: "outline", size: "sm" }),
    "h-11 rounded-md bg-card/60 px-5 font-bold hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 sm:h-10",
  );

  return (
    <div
      className={cn("grid grid-cols-2 gap-3 sm:flex sm:flex-wrap", classname)}
    >
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={primaryClassName}
        >
          Live Demo
          <ExternalLinkIcon className="ml-2 size-4" />
        </a>
      ) : (
        <Button disabled size="sm" className={primaryClassName}>
          Live Demo
          <ExternalLinkIcon className="ml-2 size-4" />
        </Button>
      )}
      {githubUrl ? (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryClassName}
        >
          View on GitHub
        </a>
      ) : (
        <Button
          disabled
          variant="outline"
          size="sm"
          className={secondaryClassName}
        >
          View on GitHub
        </Button>
      )}
    </div>
  );
}
