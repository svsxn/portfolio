import * as motion from "motion/react-client";
import { TechStack } from "./tech-stack";

export function HeroHighlights() {
  return (
    <motion.div
      // variants={itemVariants}
      className="mt-2 sm:mt-14 lg:mt-16"
    >
      <TechStack />
    </motion.div>
  );
}
