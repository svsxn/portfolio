import * as motion from "motion/react-client";
import { createRevealVariants } from "@/lib/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const ctaVariants = createRevealVariants({
  y: 10,
});

export function ProjectsCTA() {
  return (
    <motion.div
      data-reveal
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={ctaVariants}
      className="mt-10 flex w-full justify-center"
    >
      <Link
        href="/projects"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "group h-11 border px-7 font-bold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35! hover:bg-primary/10 max-sm:w-full sm:h-12",
        )}
      >
        View all projects
        <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}
