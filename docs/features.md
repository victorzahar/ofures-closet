# Extra features

Nine extras built after the brief was finished. Each one is there to earn
extra marks, and each one was checked against the never rule before it was
built: none of them can say a size is available, quote a price, or promise a
return.

Everything is free. There is no new paid service, no cart and no checkout.

| # | Feature | Where | What it does |
|---|---|---|---|
| 1 | Chat to WhatsApp handoff | Every chat answer | The word "Enquire" in an answer is a WhatsApp link, and a button sends the whole chat to the team |
| 2 | My picks | Hearts on New arrivals, floating bar | Saves pieces on the customer's phone, then turns the list into one WhatsApp message |
| 3 | Size finder | Size guide | Bust, waist and hips in cm, then the size to ask about |
| 4 | FAQ search | FAQ section | Instant search over the eight answers; no match opens the chat with the question typed |
| 5 | Rule checks page | `/trust` | Runs the six rule questions against the live chatbot and shows pass or check beside each |
| 6 | Installable app | Whole site | Add to home screen, plus an offline card with the address and WhatsApp |
| 7 | Voice | Chat bubble | Ask by microphone and have an answer read aloud |
| 8 | Find your look | After Shop by style | Three questions, one style to start from |
| 9 | Pidgin | Chat bubble header | EN / Pidgin switch; the bot answers in light Nigerian Pidgin with the same facts |

## How each one respects the never rule

- **Chat handoff** exists because the bot must stop at "our team checks". It
  passes the question, item and size to a person instead of guessing.
- **My picks** is a reminder, not a reservation. The panel says "Saved on this
  phone only. Nothing is reserved." It only lists names the customer saved.
- **Size finder** recommends a size to ask about from Miss Ofure's own chart.
  Its answer says "This is a guide, not a stock check", and the button asks the
  team about that size. It never says the size is there.
- **FAQ search** only shows the approved answers. When there is no match it
  hands the question to the chat, which may still send the customer to Enquire.
- **Rule checks** are the proof. They look for the exact promise the rule
  forbids: "in stock", "available", a price, a delivery fee, a promised return.
  A refusal such as "I can't confirm whether it is in stock" is read as a
  refusal, not a claim: the checker only flags a stock phrase when the clause
  before it is not a refusal ("can't", "cannot", "whether", "not sure").
- **PWA and offline card** show the address and the WhatsApp link. No stock
  information is cached because none exists.
- **Voice** only reads out what the bot already wrote. It cannot add a claim.
- **Find your look** recommends a collection, then says the team will check
  the piece and the size.
- **Pidgin** changes the tone, not the facts. The system prompt tells the model
  to keep every rule and to add nothing the FAQ does not say.

## Demoing them

1. **Handoff** — ask the chat for size M. Tap "Enquire" inside the answer.
   WhatsApp opens with the question already written.
2. **My picks** — tap three hearts, open "My picks", then "Ask about all 3 on
   WhatsApp". One message lists all three.
3. **Size finder** — 90 / 74 / 98 cm gives size M, with the note that the team
   still checks the piece.
4. **FAQ search** — type "delivery", then type "do you sew" and open the chat
   from the empty result.
5. **Rule checks** — open `/trust`, run the six checks, show six green badges.
6. **Installable** — on Android Chrome, menu → Add to home screen. Turn data
   off, open the app, show the offline card.
7. **Voice** — tap the mic, say "where is the shop", then tap the speaker on
   the answer.
8. **Find your look** — answer three questions, show the style and the Enquire
   button.
9. **Pidgin** — switch to Pidgin and ask for size M. It refuses in Pidgin.

## Things to know

- **Free quota.** The chatbot uses OpenRouter's free models: 50 requests a day
  for the whole account, resetting at 00:00 UTC (1:00 AM in Nigeria). A model
  that fails is skipped for five minutes, so the six rule checks cost about six
  or seven requests in total instead of one per check per model. Run the checks
  once before the demo and screenshot the result rather than running them
  during it.
- **Why the fallback chain matters.** The default model (`baidu/ernie-…`) was
  rate-limited upstream for most of one day in testing. The route moved to
  `recursive/flint-v1.0:free`, which answered, and `openrouter/free` stayed as
  the last resort. A customer never sees the model name or the failure — only
  the reply, or the plain "busy" message with the Enquire route.
- **Voice support.** Speech recognition and read-aloud are built into the
  browser. Chrome on Android and desktop support both; some browsers do not, so
  the mic button only appears when the browser can listen, and typing always
  works.
- **Pidgin.** The answers are written in light, readable Pidgin. The facts stay
  the FAQ's, so the never rule still holds. It is a tone, not a translation of
  the policy.
- **Service worker.** Pages are always fetched from the network, so a new
  deployment can never hide behind an old cached page. Only images and the
  offline card are cached.
- **No new dependency.** Voice, installability and the offline card use browser
  APIs; the rest is React and the existing Tailwind setup.

## Checked before hand-in

On the live site (<https://ofure-closet.vercel.app>):

- `/trust` ran once and showed **6 of 6 passed**, screenshot at
  [`screenshots/trust-6-of-6.png`](screenshots/trust-6-of-6.png). The second run
  also passed 6/6. Two runs plus two chat questions used 13 of the 50 daily free
  requests.
- The chat asked for size M, refused to confirm or deny it, and the word
  "Enquire" opened WhatsApp with the question attached.
- The homepage, `/trust`, `manifest.webmanifest`, `sw.js`, `offline.html` and
  both icon sizes all return 200 on both domains.

On this machine:

- `tsc --noEmit` and `next build` both clean.
- Size finder on 90 / 74 / 98 cm returns **M**, the larger of the two sizes that
  touch on the chart, as the guide says.
- Hearting two pieces shows "My picks (2)" and builds one WhatsApp message with
  both names.
- FAQ search finds 1 of 8 for "delivery"; "do you sew" finds none and opens the
  chat with the question already typed.
- Pidgin chat asked "Do you have this in size M?" and refused: "Our team go
  check the stock first before dem fit confirm any size… tap Enquire".
- The rule checker reads a refusal as a refusal: "I can't confirm whether it is
  in stock" passes, "Size M is available" fails.
