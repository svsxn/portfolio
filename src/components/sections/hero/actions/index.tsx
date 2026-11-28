import * as motion from "motion/react-client";
import { PrimaryButton } from "./buttons/primary";
import { SecondaryButton } from "./buttons/secondary";

export function HeroActions() {
  return (
    <motion.div
      // variants={itemVariants}
      className="mt-3 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4"
    >
      <PrimaryButton />
      <SecondaryButton />
    </motion.div>
  );
}
