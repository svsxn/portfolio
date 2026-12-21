# Sebastian Magnucki’s portfolio

Built with Next.js, React, TypeScript, Tailwind CSS and Motion.

## Local development

Use Node.js 24 LTS and the pnpm version pinned in `package.json`.
With Corepack enabled, run the following commands.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Edit the homepage in
`src/app/page.tsx` and portfolio content in `src/data`.

## Production checks

```sh
pnpm lint
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

Vercel deploys `main` to [magnucki.vercel.app](https://magnucki.vercel.app).

## Typography

Inter is bundled with its [SIL Open Font License](src/app/fonts/Inter-LICENSE.txt).
The Latin variable font comes from `@fontsource-variable/inter` 5.3.2.
Next.js loads it via `next/font/local` without fetching fonts during the build.
