import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ProjectsCTA() {
  return (
    <div className="mt-10 flex w-full justify-center">
      <Link
        href="/projects"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "group h-11 border px-7 font-bold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40! hover:bg-primary/10 max-sm:w-full sm:h-12",
        )}
      >
        View all projects
        <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
