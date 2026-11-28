import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import Link from "next/link";

export default function SecondaryButton() {
  return (
    <Link
      href="#contact"
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "h-11 rounded-xl bg-card/60 px-7 font-bold hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 sm:h-12",
      )}
    >
      Get In Touch
    </Link>
  );
}
