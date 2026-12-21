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

[Verify portfolio](.github/workflows/quality.yml) runs these checks on every
pull request and push to `main`. It uses the frozen lockfile and needs no secrets.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Run `pnpm start` after a successful build to preview the site locally.
Vercel deploys `main` to [magnucki.vercel.app](https://magnucki.vercel.app).

## Browser tests

GitHub Actions runs Playwright against a production build on every pull request
and push to `main`. To run the same checks locally, install Chromium once and
run the suite.

```sh
pnpm exec playwright install --with-deps --only-shell chromium
pnpm test:e2e
```

The suite runs axe-core in light and dark themes on the desktop and mobile
homepage, each project preview, the open mobile menu and contact form feedback.
Violations fail the check and report the affected selectors and rule guidance.
These scans complement manual keyboard and screen reader testing.

The suite builds the site with placeholder email settings and starts its own
server on port 3100. A server-side mock simulates delivery and rejection.
Run `pnpm build` again before previewing with your own contact settings.
Set `CHROMIUM_PATH` to use an existing Chromium executable.

## Lighthouse CI

Run `pnpm test:lighthouse` after `pnpm build` or `pnpm test:e2e` with Chrome
installed and port 3100 free. Set `CHROME_PATH` to use a specific executable.

GitHub Actions reuses the browser test build. Across three simulated mobile
homepage loads, median performance must reach 90, median Largest Contentful
Paint must stay at or below 2.5 seconds and median Cumulative Layout Shift
must stay at or below 0.1. Every run must score 100 for SEO.

Open the HTML reports in `.lighthouseci/` for details. On failure, GitHub
Actions retains available reports for seven days as `lighthouse-reports`.

## Typography

Inter is bundled with its [SIL Open Font License](src/app/fonts/Inter-LICENSE.txt).
The Latin variable font comes from `@fontsource-variable/inter` 5.3.2.
Next.js loads it via `next/font/local` without fetching fonts during the build.

## Contact email

The homepage shows public contact links until the following server variables
are configured. Set them in Vercel → portfolio → Settings → Environment Variables
for Production, then redeploy. For local work, use the ignored `.env.local` file.
Keep credentials out of client code and Git.

| Variable             | Value                                                                           |
| -------------------- | ------------------------------------------------------------------------------- |
| `RESEND_API_KEY`     | A sending-only key from [Resend](https://resend.com/api-keys)                   |
| `CONTACT_FROM_EMAIL` | A plain email address on a [verified sender domain](https://resend.com/domains) |
| `CONTACT_TO_EMAIL`   | The single inbox that should receive inquiries                                  |

The static homepage checks these settings at build time. The server action
checks them again before sending. The visitor’s address is used for replies.
Resend accepts identical requests under the same idempotency key for 24 hours.
A successful submission confirms provider acceptance. Check the recipient
inbox and Resend delivery events to verify actual delivery.

`pnpm test` uses simulated responses and sends no email. The honeypot and
three-attempt limit per minute per IP run on each Vercel function instance.
The counters reset on cold starts. For a shared limit across instances, add
a Vercel Firewall rate limit on POST requests to `/`. Outside Vercel, the
local limiter shares one bucket across clients.
