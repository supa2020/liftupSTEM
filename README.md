# LiftUp STEM

A youth-led STEM initiative website (AI & Robotics, Health & Bio-Med, Community Outreach).

Built with Next.js 16 (App Router) + Tailwind CSS. The site is content-only: it has
**no database and no backend services at runtime**, so it deploys cleanly to any
modern Next.js host.

---

## Run locally

```bash
npm install      # or: yarn install / pnpm install
npm run dev      # http://localhost:3000
```

Build a production bundle:

```bash
npm run build
npm start
```

> There is no `.env` required to run the site. Optionally copy `.env.example` to
> `.env.local` and set `NEXTAUTH_URL` to your public URL so social-share/SEO
> metadata uses the right domain.

---

## 1. Push to GitHub

From this folder:

```bash
git init
git add .
git commit -m "Initial commit: LiftUp STEM site"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

(Create the empty repo first at https://github.com/new, without a README so the
push is not rejected.)

---

## 2. Deploy to Vercel (recommended, zero-config)

Vercel is made by the creators of Next.js, so this needs no configuration.

1. Go to https://vercel.com/new and "Import" your GitHub repo.
2. Framework preset is auto-detected as **Next.js**. Leave build settings default
   (Build command `next build`, output handled automatically).
3. (Optional) Add an environment variable `NEXT_PUBLIC_SITE_URL` = your production URL
   (used for the sitemap, robots.txt and social share links).
4. Click **Deploy**.

Every push to `main` then redeploys automatically. Custom domains are added under
Project -> Settings -> Domains.

---

## 3. Deploy to Cloudflare (static assets, no server)

The site is content only, so on Cloudflare it is deployed as plain static files.
`next build` with `NEXT_OUTPUT_MODE=export` writes the whole site into `out/`, and
the committed `wrangler.jsonc` tells Cloudflare to serve that folder directly.
Because `wrangler.jsonc` is present, Cloudflare does NOT run the OpenNext adapter
(the OpenNext path is what caused the earlier `WORKER_SELF_REFERENCE` error).
Vercel ignores `wrangler.jsonc` and `NEXT_OUTPUT_MODE`, so the same repo keeps
building normally there.

1. Cloudflare dashboard: **Workers & Pages -> Create -> Import a repository**, then
   pick this repo. (The project name must match the `name` in `wrangler.jsonc`,
   which is `liftupstem` - rename either side so they match.)
2. Build settings:
   - **Framework preset:** None / No framework
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy` (the default)
3. Environment variables (Production, and Preview if you use it):
   - `NEXT_OUTPUT_MODE` = `export`  (required - without it `out/` is not created)
   - `NODE_VERSION` = `20`
   - `NEXT_PUBLIC_SITE_URL` = `https://<your-project>.workers.dev` (or your custom domain)
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = your `G-...` id (optional, Google Analytics)
   - `NEXT_PUBLIC_CF_BEACON_TOKEN` = your token (optional, Cloudflare Web Analytics)
4. **Save and Deploy.** Custom domains go under the project's **Settings -> Domains**.

Security headers for Cloudflare live in `public/_headers` (for Vercel they live in
`vercel.json`). `NEXT_PUBLIC_*` values are baked in at build time, so after changing
one, trigger a new deployment.

Wrangler CLI alternative:

```bash
NEXT_OUTPUT_MODE=export NEXT_PUBLIC_SITE_URL=https://<your-project>.workers.dev npm run build
npx wrangler deploy
```

---

## Project structure

```
app/            Pages and routes (App Router)
components/     UI + site components
lib/            Content loader and helpers
src/data/       Site content (categories, programs, learn items) as JSON
public/         Static assets (logo, images, icons, _headers for Cloudflare)
vercel.json     Security headers for Vercel
wrangler.jsonc  Cloudflare static-assets deploy config (serves ./out)
```

## Notes

- Images are configured with `images: { unoptimized: true }`, so no image
  optimization server is required on any host.

## Deploying to Vercel (important)

This project is built on React 19 + Next.js 16. Two settings are required so
Vercel's `npm` install and build succeed (they are already applied in this bundle):

1. **`.npmrc`** at the repo root contains `legacy-peer-deps=true`. Some UI
   packages still declare a React 18 peer dependency; this lets npm install
   cleanly with React 19.
2. **`package.json` `overrides`** pin `motion-dom`/`motion-utils` to the versions
   `framer-motion` needs. Without this, npm installs newer, incompatible versions
   and the build fails with `export activeAnimations was not found`.

The `prisma/` folder and the `@prisma/client` / `prisma` / `@auth/prisma-adapter`
dependencies were removed because the site has no database at runtime; leaving the
Prisma client in place makes the Vercel install step fail.

No special Vercel settings are needed: Framework = Next.js, Build = `next build`,
Install = default. Just push this repo and deploy.
