import Image from "next/image";

type Props = Pick<Project, "image" | "title">;

export function FeaturedProjectPreview({ image, title }: Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl border bg-background/70 shadow-2xl">
      <div
        aria-hidden="true"
        className="flex h-9 items-center gap-2 border-b px-4"
      >
        <span className="size-2.5 rounded-full bg-red-500/80" />
        <span className="size-2.5 rounded-full bg-yellow-500/80" />
        <span className="size-2.5 rounded-full bg-green-500/80" />
      </div>
      <div className="relative aspect-16/10">
        <Image
          src={image}
          alt={`${title} application preview`}
          fill
          sizes="(min-width: 1152px) 554px, (min-width: 1024px) calc(55vw - 82px), (min-width: 640px) calc(100vw - 100px), calc(100vw - 84px)"
          className="object-cover"
        />
      </div>
    </div>
  );
}
