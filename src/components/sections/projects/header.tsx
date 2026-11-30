import { Eyebrow } from "@/components/ui/eyebrow";

export function ProjectsHeader() {
  return (
    <div className="max-w-2xl">
      <Eyebrow label="Selected work" />
      <h2
        id="projects-heading"
        className="mt-6 text-4xl font-bold tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl"
      >
        Selected Projects
      </h2>
      <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:leading-8">
        A focused selection of web applications built with Next.js, Supabase,
        TypeScript, and scalable product architecture.
      </p>
    </div>
  );
}
