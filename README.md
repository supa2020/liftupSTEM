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
3. (Optional) Add an environment variable `NEXTAUTH_URL` = your production URL.
4. Click **Deploy**.

Every push to `main` then redeploys automatically. Custom domains are added under
Project -> Settings -> Domains.

---

## 3. Deploy to Cloudflare Pages

Next.js apps with server rendering run on Cloudflare via the official adapter
`@cloudflare/next-on-pages` (Cloudflare's edge runtime).

### Option A - Cloudflare dashboard (Git integration)

1. Install the adapter and add a build script (already runnable with the commands
   below; commit these changes):
   ```bash
   npm install -D @cloudflare/next-on-pages
   ```
   Add to `package.json` scripts:
   ```json
   "pages:build": "npx @cloudflare/next-on-pages"
   ```
2. In the Cloudflare dashboard: **Workers & Pages -> Create -> Pages -> Connect to Git**.
3. Pick your repo and set:
   - **Build command:** `npx @cloudflare/next-on-pages`
   - **Build output directory:** `.vercel/output/static`
   - **Environment variable:** `NODE_VERSION` = `20` (and optionally `NEXTAUTH_URL`).
4. Deploy. Add custom domains under the Pages project's **Custom domains** tab.

### Option B - Wrangler CLI

```bash
npm install -D @cloudflare/next-on-pages wrangler
npx @cloudflare/next-on-pages
npx wrangler pages deploy .vercel/output/static
```

> Note: Cloudflare Pages runs code on the **edge runtime**. This site uses only a
> lightweight request layer (`proxy.ts`) that sets security headers, which is edge
> compatible. If you later add Node-only server code, mark those routes
> `export const runtime = 'edge'` or host them on Vercel instead.

---

## Project structure

```
app/            Pages and routes (App Router)
components/     UI + site components
lib/            Content loader and helpers
src/data/       Site content (categories, programs, learn items) as JSON
public/         Static assets (logo, images, icons)
proxy.ts        Request layer that sets security headers
```

## Notes

- `prisma/` and the Prisma dependencies are vestigial (the site does not use a
  database). You may delete `prisma/`, `scripts/safe-seed.ts`, and the
  `@prisma/client` / `prisma` entries in `package.json` if you want a leaner repo.
- Images are configured with `images: { unoptimized: true }`, so no image
  optimization server is required on any host.
