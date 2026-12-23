import { Eyebrow } from "./eyebrow";
import { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  titleId: string;
  description: string;
};

export function SectionIntro({ eyebrow, title, titleId, description }: Props) {
  return (
    <div data-reveal>
      <Eyebrow label={eyebrow} />
      <h2
        id={titleId}
        className="mt-6 max-w-150 text-4xl font-bold tracking-[-0.045em] sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
