# Before/after image prompts (Gemini)

The slider only works if both images line up exactly. So for each room:

1. **Generate the AFTER (clean) image** with the room prompt below.
2. **Upload that image back to Gemini** in the same chat and run the BEFORE (dirty) edit prompt.
   Editing keeps the camera, furniture and lighting; generating a separate image would not.
3. Save both as **square JPGs (1600px is plenty)** into `public/services/` with these exact names
   (overwrite the placeholders):

| Room | Clean | Dirty |
|---|---|---|
| Living room | `living-room-after.jpg` | `living-room-before.jpg` |
| Kitchen | `kitchen-after.jpg` | `kitchen-before.jpg` |
| Bathroom | `bathroom-after.jpg` | `bathroom-before.jpg` |
| Bedroom | `bedroom-after.jpg` | `bedroom-before.jpg` |

If an edit shifts the framing or moves furniture, regenerate it. Flip the slider back and
forth in the browser to check that the walls and furniture stay put.

---

## Shared style (already included in each prompt)

Photorealistic interior photo, square 1:1, eye-level wide-angle shot, warm natural daylight
from a window, cozy modern Texas farmhouse style, cream walls with soft teal and blush-pink
accents, no people, no text, no logos, no watermarks.

---

## Step 1: AFTER (clean) prompts

**Living room**
> Photorealistic interior photo of a cozy modern Texas farmhouse living room, square 1:1, eye-level wide-angle shot from the doorway. A cream sofa with teal and blush-pink throw pillows, a wooden coffee table, a rug on a hardwood floor, a bookshelf, a window with warm natural daylight. The room is spotless and freshly cleaned: gleaming floors, perfectly fluffed pillows, a folded throw, dust-free surfaces, a few subtle sparkle glints of light on the glass and wood. No people, no text, no logos.

**Kitchen**
> Photorealistic interior photo of a cozy modern Texas farmhouse kitchen, square 1:1, eye-level wide-angle shot. White shaker cabinets, a soft teal island, butcher-block and white quartz counters, a stainless farmhouse sink under a window with warm natural daylight, a gas stovetop, a tile backsplash. The kitchen is spotless and freshly cleaned: clear shining counters, a gleaming sink and faucet, a polished stovetop, a few subtle sparkle glints of light on the chrome and stone. No people, no text, no logos.

**Bathroom**
> Photorealistic interior photo of a cozy modern Texas farmhouse bathroom, square 1:1, eye-level wide-angle shot. A white vanity with a framed mirror, a glass-door shower with white subway tile, a toilet, a soft teal bath mat, blush-pink towels, a small window with warm natural daylight. The bathroom is spotless and freshly cleaned: crystal-clear shower glass, a gleaming faucet and sink, neatly folded towels, a few subtle sparkle glints of light on the chrome and glass. No people, no text, no logos.

**Bedroom**
> Photorealistic interior photo of a cozy modern Texas farmhouse bedroom, square 1:1, eye-level wide-angle shot. A queen bed with a wooden headboard, cream bedding with teal and blush-pink accent pillows, nightstands with lamps, a dresser with a mirror, a rug on a hardwood floor, a window with warm natural daylight. The bedroom is spotless and freshly cleaned: a crisply made bed, clear surfaces, gleaming floors, a few subtle sparkle glints of light on the mirror and wood. No people, no text, no logos.

---

## Step 2: BEFORE (dirty) edit prompt

Upload the clean image, then send this. Use the same prompt for every room and add the
room-specific mess line at the end.

> Edit this exact image to show the same room before cleaning. Keep the camera angle, framing, room layout, furniture, walls, window and lighting **exactly the same**; do not move, add or remove furniture. Only add realistic everyday mess and grime: clutter, dust, smudges and disorder typical of a busy family home. Remove the sparkle glints and make the surfaces look dull. It should look relatable and lived-in, not disgusting, moldy or hoarder-level. Photorealistic, square 1:1, no people, no text.

Room-specific mess lines to append:

- **Living room:** Toys and kids' shoes on the rug, scattered throw pillows, a rumpled blanket, cups and snack wrappers on the coffee table, a visible layer of dust on the shelves, crumbs on the floor.
- **Kitchen:** A sink full of dirty dishes, cluttered counters with crumbs, spills and an open cereal box, splatter and grease on the stovetop and backsplash, smudged cabinet fronts, a dirty floor.
- **Bathroom:** Soap scum and water spots on the shower glass, toothpaste splatter on the sink and mirror, towels piled on the floor, hair and grime around the sink, a dirty toilet and floor.
- **Bedroom:** An unmade bed with tangled sheets, clothes piled on the floor and chair, cluttered nightstands with cups, dust on the dresser, a smudged mirror.

---

## Tips

- Ask for **1:1 / square** explicitly if Gemini returns a different shape.
- To keep all four rooms looking like the same house, generate them in one chat
  and say "same house and style as the previous room."
- AI images are fine for illustrating the before/after idea. Once the moms have real
  before/after photos from jobs (taken from the same spot), swap them in, because real
  photos build more trust.
