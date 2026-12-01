import { Eyebrow } from "./eyebrow";

type Props = {
  eyebrow: string;
  title: string;
  titleId: string;
  description: string;
};

export function SectionIntro({ eyebrow, title, titleId, description }: Props) {
  return (
    <div className="max-w-2xl">
      <Eyebrow label={eyebrow} />
      <h2
        id={titleId}
        className="mt-6 text-4xl font-bold tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:leading-8">
        {description}
      </p>
    </div>
  );
}
