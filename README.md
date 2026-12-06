# Personal Portfolio

Next.js portfolio for Chow Wing Tim. The site is a static export, published to GitHub Pages from `main`.

## Run

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Local development has no base path.

## Build

```bash
npm run build
```

The static files are written to `out/`. The Pages workflow sets `GITHUB_PAGES=1`, which publishes the site at base path `/Personal_Portfolio`.

## Checks

The Pages workflow runs these before it deploys. Deploy starts only after both this job and the build succeed.

```bash
npm run lint
npx next typegen
npx tsc --noEmit
```

`tsc` needs the route types from `next typegen`. `next-env.d.ts` is generated and is not committed.
