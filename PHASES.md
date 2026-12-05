# PHASES.md: Ofure's Closet website

Build one phase at a time. Do not start the next phase until the current one is pushed and merged.

## Rules

1. **One repo is the single source of truth.** Every tool works on the same GitHub repo. Do not let each tool create its own project.
2. **Push when you start** (Phase 0) **and at the end of every phase.** One branch per phase, merge into `main` when the phase is done.
3. **Pull before you work:** `git pull`. Some tools push to GitHub for you.
4. **Never commit keys or passwords.** Keep them in `.env.local` (ignored by Git) and in Vercel settings.
5. **One small request per prompt.** Free plans have limits, so plan the prompt first. Limits change, so check each tool's pricing page before you start.
6. **Check the never rule** (from the client brief) in every phase that touches content or the chatbot.

## Tool order

| Order | Tool | Job |
|---|---|---|
| 1 | Claude | Plans, PRD, prompts, code review |
| 2 | v0 | Phase 1: UI and layout |
| 3 | Gemini | Phase 2: the 4 images |
| 4 | Codex | Phase 3: dropped (was database, forms, wiring) |
| 5 | OpenCode | Phase 4: small fixes, free fallback |
| 6 | Bolt | Phase 6: extras prototypes, second opinion |
| 7 | Lovable | Phase 6: extras with Supabase, admin screens |

Other free helpers to keep as backups: Gemini CLI and GitHub Copilot Free (check current limits). Vercel (hosting) is part of the plan; Supabase was dropped with Phase 3. The chatbot is built in the repo on OpenRouter's free models — see `docs/chatbot.md`.

If a tool cannot open your repo, use it only for a small prototype, then rebuild the useful part in the repo with Codex or OpenCode.

## Phase 0: Plan and set up

- **When:** Monday
- **Tool:** Claude (planning) + GitHub
- **Branch:** `main`
- **Goal:** Everything agreed on paper before any code is written.

- [x] Finish the client interview and read the problem back to the client
- [x] Write the one-page client brief and get the reply "approved"
- [x] Fill in the brackets in PRD.md (client details, never rule, sections, customer questions)
- [ ] Sign the client service agreement (both parties)
- [x] Create the GitHub repo (ofures-closet) and add README.md, PRD.md and PHASES.md
- [ ] FIRST PUSH to GitHub, before any building starts
- [x] Create a free Vercel account (keep keys out of chats)
- [x] Pushed to GitHub
- [x] Merged into main

**Done when:** Repo exists with the plan files, brief approved, agreement signed.

## Phase 1: Design the UI

- **When:** Wednesday
- **Tool:** v0
- **Branch:** `phase-1-ui`
- **Goal:** A clean, mobile-first site layout, built one section at a time.

- [x] Write the v0 prompt from the approved client brief (name, area, sections, colours)
- [x] Generate the home page first, then add one section at a time (never everything at once)
- [x] Use the client's real name, area and services. No lorem ipsum
- [x] Check it at phone width after every change
- [x] Add an Enquire button (link it to '#' for now)
- [x] Connect v0 to GitHub and push to the branch phase-1-ui
- [x] Review on GitHub, then merge into main
- [x] Pushed to GitHub
- [x] Merged into main

**Sections built (PRs #1 to #9):** header, hero, new arrivals, size guide, how ordering works,
FAQ, visit the shop, footer.

**Still open in Phase 1:** the three Enquire buttons point at `#enquire`, but no element on the
page has that id, so tapping them does nothing. Wire them in Phase 3 or 5.

**Done when:** Site looks right on a phone and the code is in GitHub.

## Phase 2: Make the images

- **When:** Wednesday (can run beside Phase 1)
- **Tool:** Gemini (Google)
- **Branch:** `phase-2-images`
- **Goal:** Four AI images in one consistent style, with every prompt saved.

- [x] Write 4 prompts: one big top image and three for services or collections
- [x] Use one style and one colour palette across all four
- [x] Show Nigerian people and places where it fits
- [x] Generate the images and pick the best version of each
- [x] Do not present them as photos of real customers or real work
- [x] Save every prompt in docs/image-prompts.md
- [x] Compress the images and add them to public/images, then replace the placeholders
- [x] Push to phase-2-images and merge into main
- [x] Pushed to GitHub
- [x] Merged into main

**Progress:** the four brief images are in `public/images/` and live — `hero.jpg` in the hero, and
`style-everyday.jpg`, `style-occasion.jpg`, `style-smart.jpg` in **Shop by style** (PR #10). v0
then replaced the hero with a video and filled **New arrivals** with six more images (PRs #13 and
#14). Phase 2 is complete.

**Done when:** 4 matching images are on the site and all prompts are in the repo.

## Phase 3: Database and forms (dropped)

- **When:** Wednesday
- **Status:** **Dropped on 2 December 2026.** Nothing was built here.
- **Why:** The site has nothing to store. It never shows stock, and every
  enquiry goes straight to WhatsApp with the item and size already written. A
  database and a form would add a login, a table and a place for personal data
  to sit, for no customer benefit.

The original plan (Supabase tables, a "No items yet" state, an enquiry form) is
still printed in the 25 November build checklist PDF. That PDF is a dated
planning document; the living plan is this file and `PRD.md` section 9.

**Done when:** not applicable — replaced by the WhatsApp-only Enquire route.

## Phase 4: Chatbot and polish

- **When:** Wednesday to Friday
- **Tool:** OpenCode + OpenRouter free models
- **Branch:** `phase-4-polish`
- **Goal:** A chatbot that keeps the never rule, and a site with no rough edges.

- [x] Write a short FAQ from the client brief (5 to 8 questions with clear answers)
- [x] Build the chat widget: one API route calling OpenRouter, the never rule in the system prompt
- [x] Tell the chatbot to send people to the Enquire button, which opens WhatsApp
- [x] Run the 5 test questions in `docs/chatbot.md` (one must be refused) — plus a rule-injection test, all six pass on the live link
- [x] Add the chat bubble embed to the site — the widget is in the layout and confirmed on the live link
- [x] Animation pass after the tutor's review: 400ms entrances with a 60ms stagger, overlays that grow from their button, a hero that paints without JavaScript, and no pin on phones
- [x] Push to phase-4-polish and merge into main (PRs #17, #18, #20)
- [x] Deployed and tested on the live link

**Note:** the brief named Chatbase, but Chatbase removed its free plan in October 2026 and the
cheapest tier is $150/month. The replacement is a custom widget on OpenRouter's free models — same job,
no bill, and the never rule sits in `lib/chatbot.ts` where it can be reviewed. Setup and the test
questions are in `docs/chatbot.md`.

**Done when:** Chatbot works on the site and the site is tidy on a phone.

## Phase 5: Launch and hand in

- **When:** Friday
- **Tool:** Vercel + GitHub
- **Branch:** `main (tag v1.0)`
- **Goal:** The site is live, tested, handed in and handed over.

- [x] Deploy from GitHub to Vercel; add environment keys in Vercel, not in code — live at <https://ofure-closet.vercel.app>. GitHub deploys were blocked for most of the build (*"the commit author doesn't have permission to create deployments"*), so early builds went out with the Vercel CLI; after the account was added to the team, PRs #26 and #27 deployed from `main` on their own (see the Deploying section in README)
- [ ] Open the live link on a real phone
- [x] Enquire opens WhatsApp with the item and size already written (standalone project — no group form)
- [x] Run the chatbot rule checks and screenshot the answers — 6 of 6 passed, see `docs/screenshots/trust-6-of-6.png`
- [x] Tag the release v1.0 on GitHub — [release v1.0](https://github.com/victorzahar/ofures-closet/releases/tag/v1.0)
- [x] Hand-in pack: approved brief, live link, 4 images and prompts, chatbot FAQ and instructions, screenshots, extras list — 8-page PDF and index in [`docs/hand-in/`](docs/hand-in/README.md)
- [ ] Show the client and hand over under the service agreement
- [x] Pushed to GitHub
- [x] Merged into main

**Done when:** Live link works, hand-in pack complete, client has seen it.

## Phase 6: Extra features (after launch)

- **When:** After Phase 5, one at a time
- **Tool:** Bolt / Lovable (prototype), Codex / OpenCode (bring into repo)
- **Branch:** `phase-6-<name>`
- **Goal:** Add new features safely without breaking the live site.

- [x] Write a 5-line mini plan first: why, what, which tool, done when
- [x] Work on one extra at a time, on its own branch
- [x] Prototype it in Bolt or Lovable, or build it directly with Codex / OpenCode
- [x] Bring only the code you need into the repo (do not let each tool make its own project)
- [ ] Test on a phone, push, and merge only if the live site still works
- [x] Update PRD.md and tick the extra off below
- [x] Pushed to GitHub
- [x] Merged into main

**Done when:** The extra works and the live site is unchanged for customers.

### Extras backlog

Built and live (details in `docs/features.md`):

- [x] Chat to WhatsApp handoff, with the conversation attached
- [x] My picks — saved pieces, sent as one WhatsApp message
- [x] Size finder from the shop's own chart
- [x] FAQ search that hands unmatched questions to the chatbot
- [x] `/trust` — rule checks against the live chatbot
- [x] Installable app with an offline card
- [x] Ask by voice, and have answers read aloud
- [x] Find your look — a three-question style quiz
- [x] EN / Pidgin switch in the chatbot

Also shipped after launch: a full-width nav and the `/shop` catalogue page with a
style filter (PR #26). It is a page, not one of the nine extras, so the count above
is unchanged.

Post-launch backlog:

- [x] Owner-editable pieces and testimonials at `/admin` (login, image upload,
  GitHub-backed saves; setup in [`docs/admin-seo-testing.md`](docs/admin-seo-testing.md))
- [ ] Real customer testimonials — the section and approval flow are ready, but
  the quotes must come from real customers with permission
- [x] Search basics — metadata, canonical URLs, `robots.txt`, `sitemap.xml` and
  `ClothingStore` structured data
- [ ] Google Business profile — external, client-owned setup and verification
- [x] Visitor analytics — Vercel Analytics plus shop filter, search and enquiry
  events
- [x] Automated unit tests — `npm test` (Vitest)

## Git cheat sheet

**First push (Phase 0):**
```
git init
git add .
git commit -m "docs: add PRD and phase plan"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ofures-closet.git
git push -u origin main
```

**Every phase:**
```
git checkout main && git pull
git checkout -b phase-1-ui
git add .
git commit -m "phase 1: home page UI"
git push -u origin phase-1-ui
```
Then open a Pull Request on GitHub and merge it. Then:
```
git checkout main && git pull
```

**Release:**
```
git tag v1.0
git push origin v1.0
```

## Starter prompt for v0 (filled in from the approved client brief)

```
Design a mobile-first website for Ofure's Closet, a clothing boutique in Akpakpava, Benin City, Nigeria. Use Next.js, Tailwind and shadcn/ui.
Start with the home page only: a one-line headline saying what the business does, a short intro, and an Enquire button.
Use these colours and mood: warm, elegant and modern; deep green, soft cream and gold; rounded corners and large readable text. Do not use lorem ipsum. Use the real name and area.
I will ask for more sections one by one.
```

Every prompt actually used in v0 is logged in `docs/v0-prompts.md`.
