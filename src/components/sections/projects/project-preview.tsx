"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRight, Expand, X } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";

const palettes = {
  sand: "from-[#f6e5d7] to-[#d8b8a0] dark:from-[#594335] dark:to-[#29201d]",
  iris: "from-[#dcdafc] to-[#aaa3df] dark:from-[#413862] dark:to-[#221f36]",
  rose: "from-[#fbd9e4] to-[#e8a8bb] dark:from-[#662d48] dark:to-[#321c28]",
};

type Props = { project: Project; featured: boolean };

export function ProjectPreview({ project, featured }: Props) {
  const { image, title, imageWidth = 1920, imageHeight, imageAlt, palette, live } =
    project;
  const sizes = featured
    ? "(min-width: 1152px) 540px, (min-width: 1024px) 47vw, 80vw"
    : "(min-width: 1152px) 454px, (min-width: 768px) 39vw, 80vw";

  return (
    <Dialog.Root>
      <Dialog.Trigger
        nativeButton={false}
        render={<a href={image} onClick={(event) => event.preventDefault()} />}
        aria-label={`Preview ${title}`}
        className={`group relative flex aspect-[1.55] cursor-zoom-in items-center justify-center overflow-hidden bg-linear-to-br focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-foreground max-lg:max-h-[70svh] max-lg:w-full ${palettes[palette]} ${featured ? "lg:col-start-2 lg:row-start-1 lg:aspect-auto lg:py-9" : ""}`}
      >
        <Image
          src={image}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          sizes={sizes}
          className="h-auto w-[84%] rounded-lg shadow-[0_12px_30px_-8px_#0005] ring-1 ring-black/10 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.035] max-lg:max-w-[88svh] sm:rounded-xl"
        />
        <span className="absolute right-3 bottom-3 flex h-10 items-center rounded-full border bg-card px-3 text-foreground shadow-sm transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:bg-primary group-focus-visible:text-primary-foreground sm:right-4 sm:bottom-4">
          <span
            aria-hidden="true"
            className="grid grid-cols-[0fr] text-xs font-semibold group-focus-visible:grid-cols-[1fr] motion-safe:transition-[grid-template-columns] motion-safe:duration-300 [@media(hover:hover)]:group-hover:grid-cols-[1fr]"
          >
            <span className="overflow-hidden">
              <span className="pr-2">Preview</span>
            </span>
          </span>
          <Expand aria-hidden="true" className="size-4" />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[92dvh] w-[94vw] max-w-5xl -translate-1/2 overflow-y-auto overscroll-contain rounded-2xl border bg-card shadow-2xl transition duration-200 outline-none data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-starting-style:scale-95">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b bg-card py-2 pr-2 pl-5">
            <Dialog.Title className="font-semibold tracking-tight sm:text-lg">
              {title}
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close preview"
              className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>
          <a
            href={image}
            target="_blank"
            rel="noopener noreferrer"
            title="Open full-size image in a new tab"
            aria-label={`Open full-size ${title} image in a new tab`}
            className="block cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring"
          >
            <Image
              src={image}
              width={imageWidth}
              height={imageHeight}
              alt={imageAlt}
              unoptimized
              className="h-auto w-full"
            />
          </a>
          <div className="space-y-4 p-5 sm:p-7">
            <Dialog.Description className="text-sm font-medium text-primary">
              {project.status} · {project.role} · {project.year}
            </Dialog.Description>
            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {live && (
              <a
                href={live.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                {live.label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
