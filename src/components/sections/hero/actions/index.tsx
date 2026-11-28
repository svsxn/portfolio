import { PrimaryButton } from "./buttons/primary";
import { SecondaryButton } from "./buttons/secondary";

export function HeroActions() {
  return (
    <div className="mt-3 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
      <PrimaryButton />
      <SecondaryButton />
    </div>
  );
}
