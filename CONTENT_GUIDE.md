# LiftUp STEM: Content Guide

This guide explains how to update the website **without touching the design code**.
Almost everything you'll want to change lives in a few plain text files you can edit
right inside GitHub (click a file, click the pencil icon, make your change, then
"Commit changes"). When you're hosted on Vercel or Cloudflare, each commit
redeploys the site automatically within a minute or two.

> You do not need to know how to code. Every file below is a simple list. Just keep
> the quotation marks, commas, and brackets exactly as shown in the examples.

---

## Where everything lives

```
src/data/                 <- ALL editable text/content
  categories.json         the 3 areas (AI & Robotics / Health & Bio-Med / Community Outreach)
  learn-items.json        articles / explainers (shown on the Learn page)
  programs.json           program cards (shown on the Programs page)
  lab-notes.json          lab notes
  site.json               the "control panel": sign-up form link + resources/brochures

public/                   <- files people download or see
  brochures/              put class-brochure PDFs here
  logo.png, og-image-v2.png, icons ...
```

The three status labels you can use anywhere are exactly: `Idea`, `Exploring`,
`In Development` (spelled and capitalized just like that).

The three category ids you can use anywhere are exactly: `ai-robotics`,
`health-biomed`, `community-outreach`.

---

## 1. Add a new article / explainer

Open **`src/data/learn-items.json`**. Each article is a block inside `{ ... }`.
Copy an existing block and change the words. The `link` line is optional:

```json
  {
    "title": "How self-driving cars see the road",
    "category": "ai-robotics",
    "description": "A plain-language look at the cameras and sensors a car uses.",
    "status": "In Development",
    "link": "https://example.com/your-article"
  }
```

- If you include `"link"`, the card shows a **"Read more"** button.
- If you leave `"link"` out, the card shows **"Full explainer coming soon."**
- Put a comma after `}` between articles, but **not** after the last one.

---

## 2. Add / change the "Get Involved" sign-up form (e.g. a Google Form)

Open **`src/data/site.json`** and paste your form link between the quotes:

```json
{
  "getInvolvedFormUrl": "https://forms.gle/your-form-code",
  "resources": []
}
```

- When this is filled in, the Get Involved page shows an **"Open the sign-up form"**
  button that opens your form in a new tab.
- When it's left empty (`""`), the page shows the **"Sign-ups are opening soon"**
  message instead. Nothing breaks either way.

> Google Forms handle their own responses, so no email setup is needed on the site.

---

## 3. Add a class brochure (PDF) or any resource link

**Step A - add the file (for PDFs):** upload your PDF into the **`public/brochures/`**
folder on GitHub (open the folder, choose "Add file" > "Upload files").

**Step B - list it:** open **`src/data/site.json`** and add an entry to `resources`:

```json
{
  "getInvolvedFormUrl": "",
  "resources": [
    {
      "title": "Fall Robotics Class",
      "description": "Dates, ages, and how to register.",
      "href": "/brochures/fall-robotics-class.pdf"
    },
    {
      "title": "Partner with us",
      "description": "A one-page overview for schools and libraries.",
      "href": "https://example.com/overview"
    }
  ]
}
```

- A brochure you uploaded uses a path that starts with `/brochures/...`.
- An outside website uses the full `https://...` address.
- These appear in a **"Brochures & links"** section on the **Get Involved** page.
- An empty list (`"resources": []`) simply hides that section.

---

## 4. Add a link to a program card

Open **`src/data/programs.json`** and add an optional `"link"` to any program
(exactly like articles). It adds a **"Learn more"** link to that card:

```json
  {
    "title": "Robotics Starter Kit",
    "category": "ai-robotics",
    "status": "Exploring",
    "description": "Beginner robotics guides for schools and clubs.",
    "serves": "Schools and clubs with limited resources",
    "link": "/brochures/robotics-starter-kit.pdf"
  }
```

---

## 5. A safety tip before you commit

JSON is picky about punctuation. After editing, paste the whole file into a free
checker like https://jsonlint.com to confirm it says "Valid JSON" before you commit.
If the site ever shows an empty section after an edit, a missing comma or quote is
almost always the cause - undo your last commit on GitHub and try again.

---

## Tracking visitors

The site has visitor analytics **built in but turned off** until you add a key for
your host. Pick whichever matches where you deploy (you can use more than one).
These are set as **environment variables** in your host's dashboard - not in the
code - so no secrets ever live in the repo.

| Host / tool | What to set | Where to get it |
|---|---|---|
| **Google Analytics 4** (any host) | `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-XXXXXXXXXX` | https://analytics.google.com -> Admin -> Data Streams -> your web stream -> "Measurement ID" |
| **Vercel Web Analytics** | `NEXT_PUBLIC_VERCEL_ANALYTICS` = `1` **and** turn on "Web Analytics" in the Vercel project | Vercel project -> Analytics tab -> Enable |
| **Cloudflare Web Analytics** | `NEXT_PUBLIC_CF_BEACON_TOKEN` = your beacon token | Cloudflare dashboard -> Web Analytics -> add a site -> copy the token |

### How to set an environment variable
- **Vercel:** Project -> Settings -> Environment Variables -> add the name and value -> redeploy.
- **Cloudflare Pages:** Project -> Settings -> Environment variables -> add -> redeploy.

After it's set and the site redeploys, visits show up in that tool's dashboard
(usually within a few minutes). All three options are privacy-friendly and need no
cookie banner for basic visitor counts. If you set none, the site simply collects
nothing - which is the current default.

> Tip: Google Analytics works on **any** host, so it's the most portable choice if
> you're not sure. Cloudflare's and Vercel's are the simplest if you deploy there.
