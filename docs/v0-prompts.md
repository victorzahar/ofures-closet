# v0 prompts — Ofure's Closet

Every prompt used in v0, in the order it was used. Keep this file updated: v0 chat history
does not move between accounts, but this file does.

---

## Prompt 1 — Home page (first version)

Design a mobile-first website for Ofure's Closet, a clothing boutique in Akpakpava, Benin City, Nigeria. Use Next.js, Tailwind CSS and shadcn/ui.

Build only the home page first:
- A top section with the headline "Stylish clothes from Ofure's Closet, Akpakpava, Benin City" and a short, friendly intro of one or two sentences.
- A clear main button called "Enquire" that links to #enquire for now.
- A large grey placeholder block for the main image. I will add an AI image later.

Style: warm, elegant and modern. Colours: deep green, soft cream and gold. Rounded corners, large readable text, and it must look good on a phone at 375px width.

Rules:
- Use the real name and area. No lorem ipsum.
- Do not show "in stock" or "available" labels, size availability or stock counts anywhere.
- Keep the code simple, with a separate component for each section, so I can add sections one at a time.

I will ask for more sections one by one.

---

## Prompt 2 — Fix the hero (v0 made it look like a product page)

Change the top of the home page. Remove the row of 5 thumbnails. Put the headline "Stylish clothes from Ofure's Closet, Akpakpava, Benin City", the short intro and the black Enquire button directly above one large hero image placeholder, so they are visible on the first phone screen. Keep the clean style we have now.

---

## Prompt 3 — New arrivals

Add a "New arrivals" section as a horizontal scroll of cards, like "You may also like". Each card has only a name and a short description. No prices, ratings, sizes, stock or Add to Cart.

---

## Prompt 4 — Size guide

Add a "Size guide" section with a simple chart. Under it, add the text "Not sure about your size? Tap Enquire and our team will check for you."

---

## Prompt 5 — FAQ

Add an FAQ accordion with these 8 questions: Do you have this in my size? When is your new stock coming? Can I return it if it does not fit? Where is the shop? How much is it? How do I order? Do you deliver, and how much is delivery? Can I pay when it arrives? Leave the answers as short placeholders for now.

---

## Prompt 6 — Ordering steps, location, footer

Add a "How ordering works" section with 3 simple steps: Enquire, we reply, we deliver. Then add a shop location section for Akpakpava, Benin City, and a footer with the Enquire button.

---

## Prompt 7 — Fill the FAQ answers

Replace the FAQ placeholder answers with these, word for word. Do not add anything else.

- Do you have this in my size? → Our team checks the stock for you. Tap Enquire and tell us the item and size, and we will confirm.
- When is your new stock coming? → New pieces arrive about every two weeks.
- Can I return it if it does not fit? → Talk to us first. Our team looks at the item and decides.
- Where is the shop? → We are in Akpakpava, Benin City.
- How much is it? → Ask us on Enquire and we will tell you the price.
- How do I order? → Tap Enquire, we reply, then we deliver.
- Do you deliver, and how much is delivery? → Yes, we deliver. The cost depends on your area — ask on Enquire.
- Can I pay when it arrives? → Ask us on Enquire and our team will confirm.

Never state that a size or item is in stock or available.

---

## Notes / things v0 got wrong

- First version copied a template too closely: XS–3X size buttons (some greyed out), Add to Cart, cart and checkout screens, payment logos, "30-day money-back", "Free shipping", star ratings and review counts, dollar prices with discounts. All of that breaks the brief and the never rule.
- 5 thumbnails were requested instead of 4 images (1 hero + 3 new arrivals).

---

## Prompt 14 — How ordering works

> Numbering follows the v0 chat. Prompts 8 to 13 were short follow-up tweaks (header strip,
> section margins, FAQ answers, letter sizes). Each one is listed in the pull-request log at
> the bottom of this file.

```
Add a "How ordering works" section between the Size guide and the FAQ, with 3 simple steps:
1. Tap Enquire and tell us the item and your size.
2. Our team checks and replies with the price and the delivery fee.
3. We confirm your order and arrange delivery: a rider inside Benin City, or a dispatch company for other cities.

Under the steps, add this note: "Payment on delivery is possible for some orders in Benin City. Our team decides when they confirm your order."

Use the same style as the other sections. Do not show prices, stock labels or whether any size is available.
```

**Result:** `components/sections/how-ordering-works.tsx`, merged in PR #9.

---

## Prompt 15 — Visit the shop and footer

```
Add a "Visit the shop" section after the FAQ with this text: "Ofure's Closet, Akpakpava Road, Benin City. Tap Enquire if you need directions."

Add a footer with the shop name, "Akpakpava Road, Benin City", the black Enquire button, and a small line: "Images are AI-generated illustrations."

Use the same style as the other sections. Do not change anything else.
```

**Result:** `components/sections/visit-the-shop.tsx` and `components/sections/site-footer.tsx`,
merged in PR #9.

---

## Prompt 16 — Hero image and Shop by style (done)

**Result:** PR #10, `v0/hero-and-shop-by-style`. Merged and live.

The exact wording sent to v0 for this one was not captured, so the intent is recorded instead:

- Put the real hero photograph into the hero, replacing the grey block
- Add a "Shop by style" section with three cards — Everyday, Occasions, Smart and office
- Each card: a 4:5 image, a title, no price, no stock or size labels

**Files it added:** `public/images/hero.jpg`, `style-everyday.jpg`, `style-occasion.jpg`,
`style-smart.jpg`, and `components/sections/shop-by-style.tsx`.

**Section order after PR #10:** header → hero → Shop by style → New arrivals → size guide →
how ordering works → FAQ → visit the shop → footer.

**Still open:** New arrivals still has 6 grey placeholders. Either cut it to 3 cards, give it
images, or drop the section — Shop by style now does the same job with real pictures.

---

## What was actually merged (pull request log)

Every change below went through a pull request from a `v0/...` branch into `main`.

| PR | Branch | What changed |
|---|---|---|
| #1 | `v0/aesthetica-style-home` | First home page in the neutral Aesthetica-style theme |
| #2 | `v0/hero-text-above-image` | Hero simplified: headline, intro and Enquire above one large image; 5 thumbnails removed |
| #3 | `v0/new-arrivals-section` | New arrivals section with horizontal scrolling |
| #4 | `v0/size-guide-faq` | Size guide and FAQ accordion added |
| #5 | `v0/full-width-sections` | Section margins aligned with the header on mobile |
| #6 | `v0/faq-answers` | FAQ answers filled in |
| #7 | `v0/size-guide-letter-sizes` | Size guide changed to letter sizes, with measuring tips |
| #8 | `v0/header-white-strip` | Solid white header strip, size guide component updated |
| #9 | `v0/ordering-visit-footer` | How ordering works, visit the shop and footer sections (prompts 14 and 15) |
| #10 | `v0/hero-and-shop-by-style` | Real hero image, Shop by style section with three images |

**Phase 1 is closed.** All 8 sections are built and merged. The only thing left is the Enquire
button: header, hero and footer link to `#enquire`, but nothing on the page has that id yet.
Wire it in Phase 3 or 5.

**Phase 2** added the four images. See `docs/image-prompts.md`.
