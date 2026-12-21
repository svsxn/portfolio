import { PrimaryButton } from "./buttons/primary";
import { SecondaryButton } from "./buttons/secondary";

export function HeroActions() {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-9 md:justify-start md:gap-4">
      <PrimaryButton />
      <SecondaryButton />
    </div>
  );
}
