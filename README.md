# Ofure's Closet

**Live site:** <https://ofure-closet.vercel.app> (the old plural link, <https://ofures-closet.vercel.app>, also works)
**Hand-in tag:** [v1.0](https://github.com/victorzahar/ofures-closet/releases/tag/v1.0)
**Hand-in pack:** [`docs/hand-in/`](docs/hand-in/README.md) — the 8-page PDF and its index

A mobile-first website and AI chatbot for **Ofure's Closet**, a clothing boutique in
Akpakpava, Benin City, Nigeria.

Built as the personal capstone project for the **AG Southern AI Class (Tech for Youth)**.
Owner: **Miss Ofure Ehiorobo**. Builder: **Zahar**.

The Enquire button opens WhatsApp with the item and size already written. This is a
standalone project — no group workflow or shared system is involved.

---

## The one rule that matters

> **Never confirm that a size is available. Staff check the stock first.**

No "in stock" labels, no size-availability badges, no stock counts, no cart, no checkout.
The chatbot never answers a size question with yes or no — it sends the customer to Enquire.
Returns and refunds are decided by a person, never promised by the site.

---

## Stack

| Part | Tool |
|---|---|
| UI | v0 — Next.js, Tailwind, shadcn/ui |
| Images | Gemini |
| Code and fixes | Codex, OpenCode |
| Database | None in v1 — content lives in the repo (`lib/catalogue.ts`, `lib/faq.ts`) |
| Hosting | Vercel (free plan), deployed from this repo |
| Chatbot | Custom widget, OpenRouter free models — see [`docs/chatbot.md`](docs/chatbot.md) |
| Enquiries | WhatsApp — the team chat opens with the item and size written |

---

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

---

## Deploying

Pushing to `main` deploys automatically. For most of the build Vercel refused the
GitHub pushes with *"the commit author doesn't have permission to create
deployments"*, because `victorzahar` was not on the Vercel team. Once the account
was invited, the shop-page merge (PR #26) and the hand-in merge (PR #27) both
produced READY production deployments and moved the alias within seconds.

If the block ever comes back, the CLI fallback below still works. Deploy from a
folder that has no `.git`: with no commit to read, Vercel cannot attribute the
deployment to the wrong author. `--archive=tgz` matters too — a plain upload
failed with `fetch failed` here.

```powershell
vercel login                                   # once per machine; confirm the device code in the browser
vercel link --project ofure-closet --scope z8-7518

$tmp = "$env:TEMP\ofures-deploy"
robocopy . $tmp /E /XD node_modules .next .git .vercel /XF .env.local
New-Item -ItemType Directory "$tmp\.vercel" -Force | Out-Null
Copy-Item .vercel\project.json "$tmp\.vercel\project.json"
Set-Location $tmp
vercel deploy --prod --yes --archive=tgz
```

When it prints `Aliased https://ofure-closet.vercel.app`, check both domains (page, `/trust`,
`manifest.webmanifest`, `offline.html`). `.vercelignore` keeps `.env.local` out of anything the CLI
uploads.

The API method also works when a token is available: create a deployment with `gitSource` pointing
at the commit, which keeps the deployment tied to GitHub.

After any deploy, check <https://ofure-closet.vercel.app> — page, `/shop`, `/trust`,
`manifest.webmanifest`, `offline.html`. If a blocked deployment is ever created,
the alias can point at it until a `READY` one replaces it.

---

## Project structure

```
app/
  layout.tsx          page shell, metadata, mounts the header and chat widget
  page.tsx            composes the sections
  shop/page.tsx       the full catalogue with a style filter
  api/chat/route.ts   the chatbot's only server route (OpenRouter)
  globals.css         colours and base styles
components/
  sections/           one file per page section
    site-header.tsx
    hero.tsx
    shop-by-style.tsx
    new-arrivals.tsx
    shop-catalog.tsx
    size-guide.tsx
    how-ordering-works.tsx
    faq.tsx
    visit-the-shop.tsx
    site-footer.tsx
    chat-widget.tsx
  ui/                 shadcn/ui primitives
data/
  products.json       the eighteen pieces, edited from /admin
  testimonials.json   approved customer quotes, edited from /admin
lib/
  products.ts         product types, filter rules and the Ask-about link
  catalogue.ts        the home-page six pieces and the three styles
  faq.ts              the 8 questions, shared by the FAQ section and the chatbot
  chatbot.ts          the never rule and the system prompt
public/
  images/             hero, style images and the eighteen piece images
docs/                 brief, agreement, checklist, prompts, chatbot, admin and SEO
```

Each section is its own component, so sections are added one at a time and never all at once.

---

## Status

| Phase | What | State |
|---|---|---|
| 0 | Plan, brief approved, repo | **Done** |
| 1 | UI in v0 | **Done** — all 8 sections built and merged (PRs #1–#9); a full-width nav and a `/shop` catalogue page followed in PR #26 |
| 2 | 4 AI images in one style | **Done** — 4 brief images (PR #10) plus 6 New arrivals images and a hero video from v0 (PRs #13–#14) |
| 3 | Supabase data and the Enquire form | **Dropped** — no database or form in v1; every enquiry goes to WhatsApp (PRD §9) |
| 4 | Chatbot (custom, OpenRouter free models) and polish | **Done** — widget live; `baidu/ernie-5.5-flash-preview:free`, then `recursive/flint-v1.0:free`, then `openrouter/free`; key set in Vercel for all three environments; six rule checks pass on the live link |
| 5 | Launch on Vercel and hand in | **In progress** — live at <https://ofure-closet.vercel.app>; hand-in pack done, phone check and client handover left |
| 6 | Extras, one at a time | **Done** — nine extras live: chat handoff, My picks, size finder, FAQ search, rule checks, installable app, voice, style quiz, Pidgin |

### Open before the demo

- [x] The Enquire buttons now land on the Enquire section (`id="enquire"`), which opens WhatsApp with the item and size pre-filled
- [x] New arrivals has six real images now (v0, PR #14), so Phase 2 is complete
- [x] Delivery wording ("rider inside Benin City, dispatch for other cities") and "payment on delivery is possible for some Benin City orders" are recorded on page 3 of the interview sheet, and the same words are the FAQ in `lib/faq.ts`
- [x] `OPENROUTER_API_KEY` is set in `.env.local` and in Vercel (all three environments); the five test questions pass on the live link
- [x] Nine extras are live — demo steps in [`docs/features.md`](docs/features.md)
- [x] The Shop page lists the six pieces with a style filter and the same Ask-about WhatsApp link, and the nav is full width (PR #26)
- [x] `/trust` screenshotted with six green badges: [`docs/screenshots/trust-6-of-6.png`](docs/screenshots/trust-6-of-6.png)

---

## Documents

| File | What it is |
|---|---|
| [`PRD.md`](PRD.md) | What we are building and why — problem, never rule, sections, the 8 FAQ |
| [`PHASES.md`](PHASES.md) | Phase-by-phase plan, tool order, git steps |
| [`docs/Client-Brief-Ofures-Closet.pdf`](docs/Client-Brief-Ofures-Closet.pdf) | The one-page brief, approved by the client |
| [`docs/Website-Service-Agreement.pdf`](docs/Website-Service-Agreement.pdf) | Client service agreement — red lines to fill, then sign |
| [`docs/Website-Build-Checklist.pdf`](docs/Website-Build-Checklist.pdf) | Tick-box checklist for each phase |
| [`docs/Client-Interview-Sheet-Ofures-Closet.pdf`](docs/Client-Interview-Sheet-Ofures-Closet.pdf) | The interview questions and answers |
| [`docs/v0-prompts.md`](docs/v0-prompts.md) | Every prompt used in v0, in order |
| [`docs/image-prompts.md`](docs/image-prompts.md) | The four final image prompts, the style line, and the alt text |
| [`docs/chatbot.md`](docs/chatbot.md) | How the chatbot works, the OpenRouter setup, the never rule and the 5 test questions |
| [`docs/features.md`](docs/features.md) | The nine extra features, how each respects the never rule, and how to demo them |
| [`docs/admin-seo-testing.md`](docs/admin-seo-testing.md) | Owner admin setup, testimonials, SEO, analytics events and the test suite |
| [`PUSH-TO-GITHUB.md`](PUSH-TO-GITHUB.md) | How to work with this repo — branches, pull requests, fixes for common Git errors |

---

## Working rules

- One branch per phase, then a pull request, then merge into `main`.
- Never commit keys, passwords or bot tokens. `.env*` is ignored.
- The eight customer answers live only in `lib/faq.ts`. The FAQ section and the chatbot both read that file, so change an answer there and nowhere else.
- Push at the end of every phase, not at the end of the project.
- Every change is checked against the never rule before it is merged.
