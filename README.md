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
bun run env:pull
bun run dev
```

The command creates `.env` with a local analytics placeholder and leaves existing files alone. Covers and share images come from the local dev server. No cloud login is needed.

## Dependency updates

Dependabot checks Bun and GitHub Actions weekly. CI installs the frozen Bun lockfile,
audits dependencies, lints, type-checks and builds the site.

After CI and the Vercel preview pass, a separate workflow verifies the signed Dependabot commit
and squash-merges patch and minor updates limited to `package.json` and
`bun.lock`. Major updates, workflow edits and updates with missing
version metadata need review. Vercel deploys the resulting `main` commit.
