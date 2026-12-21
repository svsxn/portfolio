import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export function PrimaryButton() {
  return (
    <Link
      href="#projects"
      className={cn(
        buttonVariants({ size: "lg" }),
        "group h-12 gap-2 px-3 font-semibold shadow-lg shadow-primary/15 transition-all duration-200 motion-safe:hover:-translate-y-0.5 sm:px-6",
      )}
    >
      View projects
      <ArrowDown
        aria-hidden="true"
        className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
      />
    </Link>
  );
}
