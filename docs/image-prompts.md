# Image prompts — Ofure's Closet

**Tool used for every image:** Gemini (Google)
**Format:** portrait 4:5
**Count:** 4 — one hero and three collection images

Every prompt starts with the same style line, so all four look like one set.

---

## The shared style line

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.
```

---

## Where each image goes

| # | File in `public/images/` | Used in | Prompt |
|---|---|---|---|
| 1 | `hero.jpg` | Hero, top of the page | Main image |
| 2 | `style-everyday.jpg` | Shop by style → Everyday | Everyday wear |
| 3 | `style-occasion.jpg` | Shop by style → Occasions | Wedding reception |
| 4 | `style-smart.jpg` | Shop by style → Smart and office | Smart and office |

All four are live on `ofures-closet.vercel.app` as of PR #10.

---

## 1. Main image — `hero.jpg`

**Alt text:** `AI-generated illustration of a woman in a printed dress standing in a boutique`

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.

A Nigerian woman in a modern outfit with an Ankara-inspired print, standing in a bright, simple
boutique with clothing rails softly blurred behind her, confident and relaxed. No text, no
logos, no watermarks. Portrait 4:5.
```

---

## 2. Everyday wear — `style-everyday.jpg`

**Alt text:** `AI-generated illustration of a woman in a white shirt and olive trousers`

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.

A Nigerian woman in a casual chic outfit, a crisp white shirt and tailored trousers, by a
sunlit window. No text, no logos, no watermarks. Portrait 4:5.
```

---

## 3. Occasions — `style-occasion.jpg`

**Alt text:** `AI-generated illustration of a woman in an Ankara-print gown at a wedding`

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.

Same woman and same photographic style as the previous images. She wears an elegant
Ankara-print mermaid gown in navy, terracotta and gold, at a wedding reception in a Benin City
event hall with warm golden lighting and guests softly blurred behind her. She holds a small
gold clutch and nothing else in her hands. No signs, no text, no logos. Portrait 4:5.
```

**Correction prompt used after the first result** (a sign and a pole appeared at the right edge):

```
Same image, but remove the sign and pole at the right edge. No signs or text anywhere.
```

The final image has no sign and no pole.

---

## 4. Smart and office — `style-smart.jpg`

**Alt text:** `AI-generated illustration of a woman in a beige suit on a Benin City street`

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.

Same woman and same photographic style as the previous images. She walks on a busy Benin City
street in warm morning light, wearing the same beige blazer and trousers, with a motorbike taxi
softly blurred behind her. No signs, no billboards, no writing or text anywhere in the image.
Portrait 4:5.
```

**Also used as** the "smart and office wear" prompt — the short version below describes the same
picture, so only one image was made:

```
A Nigerian woman in a neutral-toned two-piece set, walking on a Benin City street in warm
morning light.
```

---

## Not used: the short occasion prompt

This describes the same subject as image 3, so it was not needed as well:

```
A Nigerian woman in an elegant Ankara-print gown, celebration mood, warm evening light.
```

---

## Rules the images keep

| Rule | Why |
|---|---|
| No text, logos or watermarks in the frame | Nothing invented, nothing borrowed from another brand |
| No signs, billboards or shop names | Real Benin City signage would put words on the site that were never checked |
| Portrait 4:5 | The layout is built for 4:5 |
| Same woman, same light, same palette in all four | They have to read as one set |
| Nothing in her hands except the gold clutch in the wedding image | Avoids props that imply stock, prices or products not sold |
| Never presented as a real customer or real stock | The footer says "Images are AI-generated illustrations" |

## Checked on the live images

- `hero.jpg` — boutique scene, no text or logos in frame
- `style-occasion.jpg` — wedding reception, no sign and no pole at the right edge
- `style-smart.jpg` — street scene, shopfronts blurred, no legible writing
- File sizes: 163 KB, 126 KB, 277 KB, 216 KB — all under the 300 KB target

All four prompts are now on record. Phase 2 is complete.

## Added later by v0 — prompts not recorded

After these four, v0 replaced the hero image with a background video and filled **New arrivals**
with six more images:

| File | Used in |
|---|---|
| `public/videos/hero.mp4`, `hero-540.mp4`, `hero-poster.jpg`, `hero-poster-540.webp` | Hero background video |
| `arrival-ankara-wrap-dress.jpg` | New arrivals |
| `arrival-linen-two-piece-set.jpg` | New arrivals |
| `arrival-classic-white-shirt.jpg` | New arrivals |
| `arrival-satin-slip-skirt.jpg` | New arrivals |
| `arrival-wide-leg-trousers.jpg` | New arrivals |
| `arrival-lace-evening-gown.jpg` | New arrivals |

No prompts were saved for these. The brief asks for every image prompt to be on record, so either
add them here or note in the hand-in that the later images were made outside the original plan.
