import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import Link from "next/link";

export function SecondaryButton() {
  return (
    <Link
      href="#contact"
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "h-12 px-3 font-semibold transition-all duration-200 hover:border-primary/40 motion-safe:hover:-translate-y-0.5 sm:px-6",
      )}
    >
      Get in touch
    </Link>
  );
}
