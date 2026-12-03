import { aboutContent } from "@/data/about";
import { AboutValueItem } from "./item";

export function AboutValues() {
  return (
    <div className="space-y-6 border-t pt-6 lg:space-y-8 lg:pt-8">
      <h3 className="text-[0.68rem] font-bold tracking-[0.22em] text-muted-foreground uppercase sm:text-xs">
        What matters to me
      </h3>
      <div className="grid max-lg:divide-y lg:grid-cols-3 lg:divide-x">
        {aboutContent.values.map((value) => (
          <AboutValueItem key={value.title} value={value} />
        ))}
      </div>
    </div>
  );
}
