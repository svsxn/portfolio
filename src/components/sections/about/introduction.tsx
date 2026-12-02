import { aboutContent } from "@/data/about";

export function AboutIntroduction() {
  const { introduction } = aboutContent;

  return (
    <div>
      <span className="block text-right text-[0.68rem] font-bold tracking-[0.22em] text-muted-foreground uppercase sm:text-xs">
        A little introduction
      </span>
      <div className="mt-2 space-y-4 md:mt-6 lg:border-l lg:pl-10">
        {introduction.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-[15px] leading-relaxed text-muted-foreground"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
