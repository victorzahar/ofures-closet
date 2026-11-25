# Ofure's Closet

A mobile-first website and AI chatbot for **Ofure's Closet**, a clothing boutique in
Akpakpava, Benin City, Nigeria.

Built as the personal capstone project for the **AG Southern AI Class (Tech for Youth)**.
Owner: **Miss Ofure Ehiorobo**. Builder: **Zahar**.

The Enquire button feeds the group's n8n workflow, **Complaint Ticket Desk** (Group Idea 06).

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
| Images | ChatGPT |
| Code and fixes | Codex, OpenCode |
| Database | Supabase (free plan) |
| Hosting | Vercel (free plan), deployed from this repo |
| Chatbot | Chatbase |
| Enquiries | n8n group workflow → Google Sheet |

---

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

---

## Project structure

```
app/
  layout.tsx          page shell and metadata
  page.tsx            composes the sections
  globals.css         colours and base styles
components/
  sections/           one file per page section
    site-header.tsx
    hero.tsx
    new-arrivals.tsx
    size-guide.tsx
    faq.tsx
  ui/                 shadcn/ui primitives
public/               images and icons
docs/                 brief, agreement, checklist, interview sheet, v0 prompts
```

Each section is its own component, so sections are added one at a time and never all at once.

---

## Status

| Phase | What | State |
|---|---|---|
| 0 | Plan, brief approved, repo | **Done** |
| 1 | UI in v0 | **In progress** — header, hero, new arrivals, size guide, FAQ built |
| 2 | 4 AI images in one style | Not started |
| 3 | Supabase data and the Enquire form | Not started |
| 4 | Chatbase chatbot and polish | Not started |
| 5 | Launch on Vercel and hand in | Not started |
| 6 | Extras, one at a time | Backlog |

### Still to build in Phase 1

- [ ] "How ordering works" section — Enquire, we reply, we deliver
- [ ] Shop location section (Akpakpava, Benin City)
- [ ] Footer with the Enquire button
- [ ] Enquire button wired to the group's form (Phase 5 replaces `#enquire` with the Production URL)
- [ ] Check the never rule across every section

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

---

## Working rules

- One branch per phase, then a pull request, then merge into `main`.
- Never commit keys, passwords or bot tokens. `.env*` is ignored.
- Push at the end of every phase, not at the end of the project.
- Every change is checked against the never rule before it is merged.
