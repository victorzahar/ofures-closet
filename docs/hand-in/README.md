# Hand-in pack — Ofure's Closet

Everything the tutor needs to mark the capstone, in one place. The same content is
laid out for printing in [`Ofures-Closet-Hand-In-Pack.pdf`](Ofures-Closet-Hand-In-Pack.pdf)
(8 pages).

| | |
|---|---|
| **Student** | Zahar (full name on the signed agreement) |
| **Client** | Miss Ofure Ehiorobo, Ofure's Closet, Akpakpava, Benin City |
| **Class** | AG Southern AI Class (Tech for Youth), Benin City |
| **Hand-in date** | 2 December 2026 |
| **Live site** | <https://ofure-closet.vercel.app> |
| **Repository** | <https://github.com/victorzahar/ofures-closet> |
| **Release** | [v1.0](https://github.com/victorzahar/ofures-closet/releases/tag/v1.0) — points at `9eab8b0`, the animation-reviewed build; `main` has since added the Shop page (PR #26) and this pack (PR #27) |
| **Deployment** | Production on Vercel, auto-deployed from `main`; checked on 3 December 2026 |

The old plural link, <https://ofures-closet.vercel.app>, also serves the same
deployment. The singular link is the one to share.

---

## What is in the pack

| Page | Section | In this folder |
|---|---|---|
| 1 | Cover and quick facts | this file |
| 2 | The shop, the problem, and the never rule | `PRD.md`, `docs/Client-Brief-Ofures-Closet.pdf` |
| 3 | Demo script and test results | `PHASES.md`, `docs/features.md` |
| 4 | The nine extras | `docs/features.md` |
| 5 | The four AI images and their prompts | `docs/image-prompts.md`, `public/images/` |
| 6 | The chatbot | `docs/chatbot.md`, `lib/faq.ts`, `lib/chatbot.ts` |
| 7 | Proof: rule checks and a real refusal | `docs/screenshots/trust-6-of-6.png`, `docs/screenshots/chat-never-rule.png` |
| 8 | Limits, accounts and handover | `README.md`, `docs/Website-Service-Agreement.pdf` |

Supporting files: `PRD.md` (plan), `PHASES.md` (what was done, including Phase 3
being dropped), `docs/chatbot.md`, `docs/features.md`, `docs/image-prompts.md`,
`docs/v0-prompts.md`, and the dated client documents (brief, interview sheet,
build checklist, service agreement v2). Screenshots used in the PDF are in
`docs/screenshots/`: the homepage, the chat refusal, the size finder, My picks
and the 6/6 rule checks.

---

## The one rule that matters

> **Never confirm that a size is available. Staff check the stock first.**

The site keeps it in four places:

1. **No stock anywhere.** No "in stock" label, no availability badge, no size
   count, no cart and no checkout. There is nothing to claim.
2. **The chatbot cannot answer either way.** The system prompt in
   `lib/chatbot.ts` forbids confirming *and* denying: no "yes, we have it", no
   "sold out", no price, no delivery date or fee, no promised return or refund,
   no promise of pay on delivery. Stock, size and order questions end at the
   Enquire button.
3. **The FAQ is the only source of truth.** The chat and the FAQ section read the
   same eight answers from `lib/faq.ts`, so they cannot drift apart, and the
   prompt tells the model not to add anything the FAQ does not say.
4. **It is checked, not assumed.** `/trust` runs six rule questions against the
   live chatbot, and a checker reads a refusal as a refusal. Two runs passed
   **6 of 6**.

---

## Demo script (about 5 minutes)

Run `/trust` **once before** the demo and show the screenshot from page 7. It
costs six or seven of the 50 daily free chat requests; running it twice during
the demo can hit the limit. Everything else costs nothing.

1. **The shop** — open the live link on a phone. Let the hero paint, then tap
   **Shop** in the nav and filter by *Occasions*. Six pieces, no prices, no
   stock labels, and every card ends at *Ask about this piece*.
2. **The never rule, live** — tap the chat bubble and ask *"Do you have the lace
   gown in size M?"* The answer says the team checks the stock, and the word
   **Enquire** is a WhatsApp link. It never says yes or no.
3. **The handoff** — tap Enquire or "Send this chat to the team on WhatsApp".
   WhatsApp opens with the question, item and size already written.
4. **My picks** — heart two pieces, open My picks, then "Ask about all 2 on
   WhatsApp". One message lists both. The panel says nothing is reserved.
5. **Size finder** — 90 / 74 / 98 cm gives **M**, with "This is a guide, not a
   stock check".
6. **FAQ search** — type `delivery` (1 of 8 answers); type `do you sew` (no
   match) and it opens the chat with the question typed.
7. **Extras** — switch to Pidgin and ask for size M (it refuses in Pidgin);
   run the style quiz; on Chrome, tap the mic and say "where is the shop".
8. **Proof** — open `/trust` and show the stored 6/6 screenshot, or run it if
   the daily quota is fresh.

Do not demo: a return, a refund, a price, a delivery date or a stock check. The
site will not answer those, and the demo should not either.

---

## Test results (2 and 3 December 2026)

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean |
| `next build` | Clean, 6 routes |
| `/trust` rule checks | **6 of 6 passed**, twice; screenshot at `docs/screenshots/trust-6-of-6.png` |
| Size question in chat | Refused, pointed to Enquire; WhatsApp link carried the question |
| Size question in Pidgin | Refused in Pidgin with the same facts |
| Size finder 90 / 74 / 98 cm | **M**, the larger of the two touching sizes, as the chart says |
| My picks, two pieces | "My picks (2)", one WhatsApp message with both names |
| FAQ search | `delivery` → 1 of 8; `do you sew` → none, chat opens pre-filled |
| Live routes | `/`, `/shop`, `/trust`, `/manifest.webmanifest`, `/sw.js`, `/offline.html` all 200 on both domains |
| Animation pass | Hero on CSS (0 AOS elements), 400ms entrances, 60ms stagger, panels grow from their button |
| Local vs live | Same build; live CSS contains `@starting-style` and the strong curve |
| Live build recheck | 3 December: `/shop` 200, full-width nav present, 60ms stagger on the Shop page, new chat refusal captured |

---

## Known limits, stated honestly

- **Free chat quota.** OpenRouter free models allow 50 requests a day for the
  whole account, resetting at 00:00 UTC (01:00 in Nigeria). A demo plus the five
  test questions uses well under 50. If it runs out, the widget says the chat is
  busy and still offers Enquire.
- **Free models may log prompts.** Do not type real customer details into the
  demo. If Ofure uses this daily, move to a paid model.
- **AI images are illustrations.** They are not photos of real stock or real
  customers, and the footer says so. Real photos can replace them later.
- **No admin screen.** Content lives in `lib/products.ts`, `lib/catalogue.ts` and
  `lib/faq.ts`, so a change is a small pull request, not a login. That is the
  first thing a later version should add.
- **No database by design.** Phase 3 was dropped; see `PRD.md` §9 and
  `PHASES.md`. Enquiries live in WhatsApp, not on the site.
- **Deploys.** Pushing to `main` deploys automatically now: the shop-page merge
  (PR #26) and the hand-in merge (PR #27) both went READY on their own. During
  the build the GitHub deploy was blocked because the account was not on the
  Vercel team, and the CLI workaround in `README.md` was used; that fallback is
  kept in case the block returns.
- **The plural domain is an alias.** `ofures-closet.vercel.app` is the same
  project as `ofure-closet.vercel.app`; removing the alias is optional cleanup.
- **The agreement has blanks.** Names, phone/email, dates, fee and support days
  are for hand-signing, as the document says.

---

## Accounts and what happens after hand-in

| Account | Used for | Current holder |
|---|---|---|
| GitHub `victorzahar/ofures-closet` | Code, releases, issues | Developer |
| Vercel project `ofure-closet` (team `z8-7518`) | Hosting and the live link | Developer |
| OpenRouter | Free chat models (`OPENROUTER_API_KEY`) | Developer |
| WhatsApp | Every enquiry, with item and size | Client |

No key, token or `.env.local` is in the repository; `.gitignore` blocks `.env*`
and allows only `.env.example`. The Vercel key lives in project settings, not in
code.

**Handover checklist**

- [ ] Read the site with Miss Ofure on a real phone, on mobile data
- [ ] Sign the service agreement (`docs/Website-Service-Agreement.pdf`, v2)
- [ ] Fill the agreement blanks (names, phone/email, dates, fee, support days)
- [x] Invite `zaharinc64@gmail.com` to the Vercel team — done; `main` now deploys from GitHub (PRs #26 and #27 both went READY)
- [ ] Transfer or recreate the Vercel project and OpenRouter key in the client's name
- [ ] Rotate the OpenRouter key and revoke the old Vercel token used during the build
- [ ] Enable 2FA on GitHub and Vercel
- [ ] Optional cleanup: remove the plural alias, delete the duplicate Vercel project
- [ ] Agree who pays if a paid plan is ever needed (the site is free today)
