# O RLY? Book Cover Collection

This is a [website](https://orlybooks.com/?utm_source=github) that shows you the book covers you need to read.

Quickly find the book cover you need and share it with your teammates to highlight a point!

Make your own cover with an open-source [generator](https://make.orlybooks.com/?utm_source=github).

## Implementation

The idea behind this website is "As simple, as possible".

That's why all the data is stored in .ts files inside the codebase, because it's cheap, fast and simple.

## Technologies

> This is a [T3 Stack](https://create.t3.gg/) project bootstrapped with `create-t3-app`.

Next.js, TypeScript, React, tRPC, Tailwind CSS, shadcn/ui

Hosted on [Vercel](https://vercel.com/)

[Axiom](https://app.axiom.co/) for logs

[PostHog](https://posthog.com/) for analytics

## Local development

```sh
bun install --frozen-lockfile
bun run dev
```

No environment file or cloud login is needed. PostHog and Google Analytics run only on https://orlybooks.com in production builds.

Links, covers and share images default to `http://localhost:3000`. To use another port, set `NEXT_PUBLIC_SITE_URL` in `.env.local`.

## Dependency updates

Dependabot checks Bun and GitHub Actions weekly. CI installs the frozen Bun lockfile,
audits dependencies, lints, type-checks and builds the site.

After CI and the Vercel preview pass, a separate workflow verifies the signed Dependabot commit
and squash-merges patch and minor updates limited to `package.json` and
`bun.lock`. Major updates, workflow edits and updates with missing
version metadata need review. Vercel deploys the resulting `main` commit.
