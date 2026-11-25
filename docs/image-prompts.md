# Image prompts — Ofure's Closet

**Tool used for every image:** Gemini (Google)
**Format:** portrait 4:5
**Count:** 4 (one hero, three collection cards) — the number the brief asks for

Every prompt below starts with the same style line, so all four look like one set.

---

## The shared style line

Use this at the start of every prompt:

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.
```

---

## The four final prompts

### 1. Hero — occasion wear at a wedding

**Goes:** the large image at the top of the page
**File:** `public/images/hero-occasion.jpg`
**Tool:** Gemini

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.

Same woman and same photographic style as the previous images. She wears an elegant
Ankara-print mermaid gown in navy, terracotta and gold, at a wedding reception in a Benin City
event hall with warm golden lighting and guests softly blurred behind her. She holds a small
gold clutch and nothing else in her hands. No signs, no text, no logos. Portrait 4:5.
```

**Correction prompt used after the first result** (the right edge had a sign and a pole):

```
Same image, but remove the sign and pole at the right edge. No signs or text anywhere.
```

**Alt text:** `Woman in a navy, terracotta and gold Ankara mermaid gown at a wedding reception in Benin City`

---

### 2. Everyday wear

**Goes:** first collection card in New arrivals
**File:** `public/images/everyday-wear.jpg`
**Tool:** Gemini

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.

A Nigerian woman in a casual chic outfit, a crisp white shirt and tailored trousers, by a
sunlit window. No text, no logos, no watermarks. Portrait 4:5.
```

**Alt text:** `Woman in a crisp white shirt and tailored trousers by a sunlit window`

---

### 3. Occasion wear

**Goes:** second collection card in New arrivals
**File:** `public/images/occasion-wear.jpg`
**Tool:** Gemini

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.

A Nigerian woman in an elegant Ankara-print gown, celebration mood, warm evening light.
No text, no logos, no watermarks. Portrait 4:5.
```

**Alt text:** `Woman in an elegant Ankara-print gown in warm evening light`

---

### 4. Smart and office wear

**Goes:** third collection card in New arrivals
**File:** `public/images/smart-office-wear.jpg`
**Tool:** Gemini

```
Warm, clean, modern fashion photography, soft natural daylight, cream and soft black tones
with a deep green accent, shallow depth of field, Nigerian woman, no text, no logos,
no watermarks. Portrait 4:5.

Same woman and same photographic style as the previous images. She walks on a busy Benin City
street in warm morning light, wearing the same beige blazer and trousers, with a motorbike taxi
softly blurred behind her. No signs, no billboards, no writing or text anywhere in the image.
Portrait 4:5.
```

**Note:** this is the street scene with the beige blazer, which is the same brief as
"smart and office wear". One image covers both, so only one is made.

**Alt text:** `Woman in a neutral two-piece set walking on a Benin City street in warm morning light`

---

## Rules the images must keep

| Rule | Why |
|---|---|
| No text, logos or watermarks in the frame | Nothing invented, nothing borrowed from another brand |
| No signs, billboards or shop names | Real Benin City signage would put words on the site that were never checked |
| Portrait 4:5 | The layout is built for 4:5 |
| Same woman, same light, same palette in all four | They have to read as one set |
| Nothing in her hands except the gold clutch in image 1 | Avoids props that imply stock, prices or products not sold |
| Never shown as a real customer or real stock | The footer says "Images are AI-generated illustrations" |

## After generating

1. Save each image into `public/images/` with the file names above.
2. Compress them (aim under 300 KB each) before committing.
3. Add the alt text above in the component.
4. Delete any rejected versions — do not commit 20 drafts.
5. Tick Phase 2 in `docs/Website-Build-Checklist.pdf`.
