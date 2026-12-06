import type { ToolkitContent } from "@/data/toolkit";
import { Check } from "lucide-react";

type Props = {
  data: ToolkitContent["engineeringExpertise"]["columns"];
};

export function ToolkitEngineeringExpertiseColumns({ data }: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-0">
      {data.map((column, index) => (
        <ul
          key={index}
          className="space-y-3 lg:border-r lg:border-border lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
        >
          {column.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Check aria-hidden="true" strokeWidth={3} className="size-4" />
              </span>
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
