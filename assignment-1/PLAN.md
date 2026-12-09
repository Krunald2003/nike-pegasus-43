# Pegasus 43 – Mobile Product Launch Page: Plan

## Goal
A simple, easy-to-navigate mobile product page for the Nike Pegasus 43 ($140, Black/White-Volt, launch 10 Dec 2026).
File: `index.html` (single page). Size data source: `Pegasus 43 size and stock list.json`.

## Page structure (top to bottom)
Target screen: 375px-wide phone (page width capped at 375px).

1. **Photo carousel** – all shoe photos in one fixed 300 × 300px box, swipeable, dot indicators.
2. **Name + price** – "Pegasus 43", category + colorway, launch-date tag, $140 directly below.
3. **Size selector** – pill-shaped size badges (T-shirt-style buttons), 3 per row, from the JSON:
   - In stock: tappable, selected size gets a black border.
   - Low stock: "Only N left" badge.
   - Sold out: stays in its place in the size order, disabled (grey, crossed out) + nudge badge **"Restock in 5 days"**.
4. **Tech copy** – short description + feature list.
5. **Customer reviews** – average rating + review cards.
6. **Related products ("Complete Your Run")** – add-ons for runners: water bottle, running cap, head sweatband, socks.
7. **Sticky bottom bar** – black **Add to Cart** CTA + **Save** (heart) button.

## Styling rules
- Font: sans-serif (Helvetica Neue / Arial; Nike's brand font is proprietary).
- Touch-first: buttons and badges at least 48px tall, CTA 56px, full rounded pills.
- CTA button black with white text.
- Clean white layout, thin grey dividers between sections, lime (volt) accent for the restock nudge.

## Behaviour
- Add to Cart with no size selected → prompt "Please select a size first."
- Add to Cart with a size → button shows "Added ✓".
- Save toggles the heart on/off.

## Status
- [x] Structure, styling and behaviour built in `index.html`
- [ ] Replace placeholder shoe drawings with real product photos
- [ ] Replace placeholder reviews and related-product prices with real content
- [ ] Load sizes from the JSON at runtime instead of the copied data (needs a web server)
