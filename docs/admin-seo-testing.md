# Admin, SEO, analytics and tests

This file covers the post-launch work added after the shop catalogue: the owner
admin screen, real-testimonial system, search basics, analytics events and the
automated test suite.

## 1. Owner admin at `/admin`

The page is not in the navigation and is marked `noindex`. It has two tabs:

- **Pieces** — add, edit, remove and upload a new image for any piece.
- **Testimonials** — add a customer quote, mark it approved, and remove it.

### How saving works

There is still no database. The shop reads from:

- `data/products.json`
- `data/testimonials.json`
- `public/images/`

When the owner saves, the admin API commits the JSON file (or the new image)
to GitHub. That commit triggers the normal Vercel deploy, so the public site
updates in about a minute. This keeps the “no database, no stock counts” design
from `PRD.md`.

Uploaded images are resized in the browser to 800px wide WebP before they are
sent, so the owner does not need to open Squoosh or learn image editing.

### Setup in Vercel

Add these environment variables in **Vercel → Project → Settings →
Environment Variables**, then redeploy:

| Variable | What it is |
|---|---|
| `ADMIN_PASSWORD` | The password Miss Ofure or the shop team types at `/admin`. Use a long unique value. |
| `ADMIN_SESSION_SECRET` | A separate random value used to sign the login cookie. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. |
| `GITHUB_CONTENT_TOKEN` | A GitHub fine-grained token for this one repository with **Contents: Read and write**. No other permissions are needed. |
| `GITHUB_CONTENT_REPO` | Optional. Defaults to `victorzahar/ofures-closet`. |
| `GITHUB_CONTENT_BRANCH` | Optional. Defaults to `main`. |

Without `GITHUB_CONTENT_TOKEN`, local development still works: saves are written
to the files in the project. On the live site, editing is disabled and the admin
page says the content store is not set up.

### Security notes

- The token is server-only and is never sent to the browser.
- The session cookie is `httpOnly`, `SameSite=Strict`, and expires after eight
  hours.
- Admin sessions use a constant-time comparison for both the password and the
  cookie signature.
- The login route is not rate-limited in code. Vercel’s firewall or a long
  unique password should be used if the site is targeted.
- Rotate `GITHUB_CONTENT_TOKEN` and `ADMIN_PASSWORD` when the site changes hands.

## 2. Real customer testimonials

`data/testimonials.json` is empty on purpose. The site does **not** invent
reviews. The home page shows the “In their words” section only when at least one
testimonial is marked `"approved": true`.

Only add a testimonial after the customer:

1. gave the quote in their own words, and
2. agreed that the shop may publish it.

The admin tab is the easiest way to add one. The public section says the quotes
are shared with permission.

## 3. Search and Google Business basics

In the code:

- Canonical URLs, Open Graph and Twitter card metadata
- `robots.txt` with `/admin` and `/api/` blocked
- `sitemap.xml` with the home and shop pages
- `ClothingStore` structured data with the shop name, address, phone, map link
  and opening hours
- A `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` variable for Search Console

Still external, because it needs the client’s Google account:

1. Create or claim the **Ofure’s Closet** Google Business Profile.
2. Use the same name, address and hours as the site: Akpakpava Road, Benin City;
   Monday to Saturday, 9am to 6pm; closed Sunday.
3. Add the website `https://ofure-closet.vercel.app` and the shop phone number.
4. Add photos and request reviews from real customers.
5. Open Google Search Console, verify the domain, and submit
   `https://ofure-closet.vercel.app/sitemap.xml`.

Do not add a price range or a stock statement to the Google profile.

## 4. Visitor analytics

Vercel Analytics is already mounted in `app/layout.tsx` and only runs in
production. In addition to page views, the shop sends these custom events:

| Event | When |
|---|---|
| `shop_filter_change` | A type, style or colour filter is selected or cleared |
| `shop_search` | The customer leaves the search box with a search term |
| `shop_sort` | The sort order changes |
| `shop_filters_clear` | “Clear all” is pressed |
| `product_enquire` | A shop card’s WhatsApp button is pressed |

View them in **Vercel → Project → Analytics**. Analytics failures are caught so
they can never block a customer’s click.

## 5. Automated tests

Run:

```bash
corepack pnpm test
```

or, if pnpm is already on the PATH:

```bash
pnpm test
```

The suite uses Vitest and covers:

- the 18 products, their slug integrity and the plan totals
- the home carousel staying on the original six
- filter parsing, URL building, counting and filtering/sorting
- the WhatsApp enquiry link
- product validation, including the never-rule guard against price and stock
  claims
- testimonial validation and the approved-only rule
- admin password and signed-session tokens
- the chatbot rule checks, including refusals that mention “in stock”

`npx tsc --noEmit` and `npm run build` should still be run before every merge.
