# PRD.md: Ofure's Closet website

Product requirements for the capstone website. Filled in from the client interview and the approved client brief on 25 November 2026. Update this file whenever the plan changes, and push it to GitHub.

## 1. Overview

A mobile-friendly website and AI chatbot for **Ofure's Closet**, a clothing boutique in **Akpakpava, Benin City**. Built as a capstone project for the AG Southern AI Class (Tech for Youth). Owner: **Miss Ofure Ehiorobo**.

## 2. The problem

What we heard in the interview (read back to the client and approved on 25 November 2026):

- Customers like the clothes online but do not know if their size is available, and they get tired of waiting for an answer.
- Customers ask about sizes by Instagram message. The owner is often busy in the shop, and staff have to go and check before she can reply.
- In the last example, the reply came a day later, the customer had already bought elsewhere, and the sale was lost.
- About 40 customer messages arrive in a week, and this happens almost every day.
- The owner feels tired and embarrassed about losing customers who like her clothes.
- A simple question takes about 10 minutes. Size questions can take a whole day.
- Only the owner sees the messages, so her staff and her customers wait for her.

**Problem statement:** Customers ask whether a size is available. Miss Ofure or her staff have to check the stock first, so customers wait for hours or a day, and some buy elsewhere. She gets about 40 messages a week and answers the same questions again and again.

## 3. The never rule

The one thing the website and the chatbot must never do: **Never confirm that a size is available. Staff check the stock first.**

The chatbot also must not promise a return or a refund. A person looks at the item and decides.

Every page, FAQ answer and chatbot instruction must be checked against this rule. The website must not show "in stock" or "available" labels or stock counts.

## 4. Goals

1. Customers can quickly learn what the shop sells and how to order.
2. Common questions are answered instantly by the chatbot, in the owner's friendly tone.
3. Anything the chatbot must not decide is passed to a person through the Enquire button.
4. The site works well on a phone and is live on a link.

## 5. Non-goals (for the first version)

Online payments, customer accounts, a full online shop with stock counts, and anything the client brief does not list.

## 6. Users

- **Customers:** mostly on phones, coming from Instagram or a link. They want quick, clear answers.
- **Owner and staff:** need to see enquiries and keep the site up to date without technical skills.

## 7. Content and sections

Sections, from the approved client brief:

- Top of the page: one line saying what Ofure's Closet does
- New arrivals
- A size guide
- How ordering works (ordering, delivery and payment — answers recorded on page 3 of the interview sheet)
- Shop location in Akpakpava
- **Enquire** button (links to the group's form Production URL in Phase 5)
- Chatbot bubble (custom widget, OpenRouter free models — see `docs/chatbot.md`)

Customer questions the chatbot and FAQ must answer:

1. Do you have this in my size? (never answered with yes or no: staff check first)
2. When is your new stock coming?
3. Can I return it if it does not fit? (a person decides)
4. Where is the shop?
5. How much is it?
6. How do I order?
7. Do you deliver, and how much is delivery?
8. Can I pay when it arrives?

The answers are written once, in `lib/faq.ts`. The FAQ section on the page and the chatbot both
read that file, so they cannot drift apart.

## 8. Features

**Must have (first version)**
- Mobile-first layout using the client's real name, area and services (no lorem ipsum)
- Four AI-generated images in one style (one main image and three for services or collections)
- Enquire button that opens WhatsApp with the item and size already written
- Chatbot built into the site (OpenRouter free models), trained on the FAQ, with the never rule in its system prompt
- Live link

**Should have**
- Content loaded from the database, so the owner can update it later
- A "No items yet" message when the database is empty

**Later (extras backlog, one at a time in Phase 6)**

Built and live (see `docs/features.md`):

- Chat to WhatsApp handoff, with the conversation attached
- My picks — saved pieces on the customer's phone, sent as one WhatsApp message
- Size finder from the shop's own chart
- FAQ search that hands unmatched questions to the chatbot
- `/trust` — the six rule checks run against the live chatbot
- Installable app with an offline card
- Ask by voice, and have answers read aloud
- Find your look — a three-question style quiz
- EN / Pidgin switch in the chatbot

Still open:

- Page for new arrivals that the owner can update (with login)
- Real customer testimonials (with permission)
- Google Business and search basics
- Visitor analytics

## 9. Data (Supabase)

Suggested starting tables. Change them to match the client brief, and check them against the never rule before showing any information to customers.

| Table | Columns | Notes |
|---|---|---|
| `new_arrivals` | id, title, description, image_url, published, created_at | Public can read rows where `published = true` |
| `site_settings` | key, value | Shop phone, address, opening hours, short intro |

Rules: do not add stock or availability columns (see the never rule). Turn on Row Level Security, give the public read-only access to published rows, and keep the Supabase keys in `.env.local` and Vercel settings, never in Git.

## 10. Tech stack

- **UI:** Next.js, Tailwind and shadcn/ui (the code v0 generates)
- **Database:** Supabase (free plan)
- **Hosting:** Vercel (free plan), deployed from GitHub
- **Chatbot:** custom widget on OpenRouter's free models (Chatbase's free plan ended in October 2026)
- **Images:** Gemini (prompts saved in `docs/image-prompts.md`)
- **Enquiries:** WhatsApp — the customer's item and size arrive in the shop's chat (standalone project, no group workflow)
- **Code:** one GitHub repo, `ofures-closet`

## 11. Success criteria

- The site is live, clear, and easy to use on a phone
- The four images look like one set, and every prompt is saved
- The chatbot answers well and keeps the never rule
- The Enquire button opens WhatsApp with the item and size written, so the team can answer
- The client has read the site and replied "approved"

## 12. Risks

| Risk | What we do |
|---|---|
| Free tool limits run out | Plan prompts first, make one small change per request, switch to the next tool in PHASES.md |
| Tools create conflicting projects | One GitHub repo only; pull before working |
| Keys or passwords leak | Keep them in `.env.local` and Vercel; never commit them or paste them in chats |
| The chatbot says something it must not | Put the never rule in its instructions; test with one question it must refuse |
| AI images look like real photos of the shop | Say clearly they are illustrations; offer to replace them with real photos |

## 13. Decisions log

| Date | Decision | Why |
|---|---|---|
| 23 Nov 2026 | Business: Ofure's Closet, client card 06 | Assigned on the picker site |
| 23 Nov 2026 | Group workflow: Idea 06, Complaint Ticket Desk | Chosen by the group; the Enquire button feeds it |
| 25 Nov 2026 | Never rule: never confirm that a size is available | Client interview; "a person checks, then a person confirms" |
| 25 Nov 2026 | Second rule: a person decides returns and refunds | Client will not promise a return in a message |
| 25 Nov 2026 | Client brief approved by the client actor | Interview read-back accepted |
| 25 Nov 2026 | No cart, checkout or online payment in v1 | Not in the brief; would break the never rule |
| 25 Nov 2026 | Tool order: v0 → Gemini → Codex → OpenCode | Free tiers; v0 for UI, Gemini for images, Codex works in the same repo |
| 25 Nov 2026 | One repo only, `ofures-closet`, branch per phase | Stops tools creating conflicting projects |
