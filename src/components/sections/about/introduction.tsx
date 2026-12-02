import { aboutContent } from "@/data/about";

export function AboutIntroduction() {
  const { introduction } = aboutContent;

  return (
    <div>
      <span className="block text-[0.68rem] font-bold tracking-[0.22em] text-muted-foreground uppercase sm:text-xs lg:text-right">
        A little introduction
      </span>
      <p className="mt-2 max-w-lg leading-7 text-muted-foreground md:mt-6 lg:max-w-none lg:border-l lg:py-4 lg:pl-10">
        {introduction.paragraph}
      </p>
    </div>
  );
}
