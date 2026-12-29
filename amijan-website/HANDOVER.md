# AMIJAN Website — Handover & Pre-Launch Checklist

Next.js + React + Tailwind CSS storefront for **AMIJAN** (little girls' home-stitched ethnic wear in Pakistan).

## 1. Central Editable Files
- **Brand, Announcement Bar, WhatsApp, Socials, Mystery Gift, Shipping, Collections & FAQs:** `src/data/site-config.ts`
- **Product Catalogue (PKR Prices, Sizes, Stock Count, Per-Item Measurements, Paired Photos):** `src/data/products.ts`
- **Homepage Photos & Featured Outfits:** `HOMEPAGE` in `src/data/site-config.ts` (product ids; sold-out outfits are replaced automatically). "Our outfits" shows three on purpose, so each one has room.
- **Homepage Opening:** `HOMEPAGE.heroProductIds`, in order. Phones swipe through all four. Large screens show only the first, so put the strongest photo first.
- **Phone Layout:** below 1024px wide the site has a bottom tab bar (`src/components/TabBar.tsx`), and product pages swap it for a bar with WhatsApp and Add to bag (`.buy-dock` in `src/components/ProductDetailClient.tsx`). Below 768px the menu, bag and filters open as sheets that pull down to close (`src/components/Overlay.tsx`).
- **Menu Photos & Links:** `MENU_PHOTOS` and `MENU_LINKS` in `src/components/Navbar.tsx`.
- **Outfit Photos on a Product Page:** `src/components/OutfitGallery.tsx`. Phones swipe; a mouse zooms.
- **"Home stitched, with a mother's love." (homepage):** `src/components/SewnTagline.tsx`. The line is drawn, not typed as page text, so its rows are set by hand for phones and for wider screens.
- **Footer:** links live at the top of `Footer.tsx`; phone, email, city and social links come from `SITE_CONFIG`. "Cash on delivery" shows while `shipping.codEnabled` is true.
- **Collections Circle (homepage):** `src/components/CollectionCircle.tsx`. `HOMEPAGE.collectionSlugs` sets the order the girls come round. A collection with no outfits is left out, so Summer joins by itself once it has some.
- **The Girls (homepage circle and Collections page):** the `girl` of each collection in `COLLECTIONS`. The pictures are in `public/images/girls/`: transparent background, 1200px high, trimmed to her outline. After replacing one, update its `width`. `tall` is her height beside the others, where 1 is the tallest. They are the shop's own model photos with only the background removed, which was done on a computer.
- **Search:** `src/lib/search.ts` finds the outfits and `src/components/SearchModal.tsx` shows them. It understands colours, sizes, occasions, prices ("under 3500"), small misspellings and Roman Urdu colour words (lal, hara). Every outfit in `src/data/products.ts` needs its `colours` filled in, or the colour buttons will not find it. The `/` key opens search on a computer.
- **Movement:** photos and headings marked `data-reveal` appear as they are reached (`src/components/Reveals.tsx`), and pages fade from one to the next (`src/app/template.tsx`). Both switch off for visitors who ask their device for less movement. Keep it to one movement at a time.
- **Clothes Rail (homepage):** all 17 outfits hang here, sold-out ones included (marked "sold out"). `HOMEPAGE.railProductIds` sets the order; the middle one faces the visitor first. A new outfit joins by itself once it has `hanging` pictures in `src/data/products.ts`, and one without them stays off the rail. The pictures are in `public/images/rail/`, two per outfit: `-side.webp` (440 × 1340) and `-front.webp` (1000 × 1340), transparent background, hook in the centre, rail 32px from the top. Keep those sizes when replacing them. The front views of 15 outfits and all the side views were made on a computer from the shop's own photos.
- **Brand Colours, Fonts, Buttons & Spacing:** the tokens at the top of `src/app/globals.css` (fonts are loaded in `src/app/layout.tsx`)
- **The Stitch (AMIJAN's signature line):** `src/app/globals.css`. It appears in three places only: the homepage tagline as it is sewn, the measuring lines on the size photo, and the hem that closes the footer. It is special because it is rare, so do not add it anywhere else. Rows that need a line use the plain `rule-t` / `rule-b`.
- **Measuring Picture (Size guide):** `src/components/MeasureGuide.tsx`. The lines are positions on that one photo, so move them if the photo changes. `sew` makes the lines sew themselves in on scroll, as on the homepage.
- **How We Make Them:** three close-ups cropped from product photos in `src/app/craftsmanship/page.tsx`. Replace them with real sewing photos when there are some.
- **Product Photo Tile & Grid:** `src/components/ProductTile.tsx`, `src/components/ProductGrid.tsx`. Two outfits to a row on phones and three on large screens, with the name and price under the photo, never on it.
- **Per-Item Measurement Card:** `src/components/ItemMeasurementsCard.tsx`
- **Draft Policies:** `src/app/policies/shipping/page.tsx`, `src/app/policies/returns/page.tsx`, `src/app/policies/privacy/page.tsx`

## 2. How to Set Exact Measurements for a Specific Outfit
Each product in `src/data/products.ts` now has its own `measurements` array (pre-filled as drafts from the standard 20–34 chart; Size 18 is marked `"To confirm"`).

To enter confirmed measurements for any outfit, pass overrides to `draftMeasurements(...)`:

```ts
measurements: draftMeasurements(["26"], {
  "26": {
    approxAge: "5–6 yrs",
    trouserLength: '26"',
    shirtLength: '24"',
    chest: '14"',
    shoulder: '11"',
    armhole: '6"',
    sleeves: '14"',
    isConfirmed: true,
    note: "Measured flat on the ready piece.",
  },
}),
```

## 3. Items Requiring Store-Owner Confirmation Before Launch
1. **Contact details (added 27 December 2026):** WhatsApp `0315 1621131`, email `amijasclothing@gmail.com`, Instagram `@amijan_clothing`, all in `src/data/site-config.ts`. Confirm the email spelling ("amijas", not "amijan").
2. **Facebook page address:** `facebook.com/amijan_clothing` does not open. Put the page's real link in `socials.facebook.url` and the footer icon and Contact link appear automatically.
3. **Final PKR Prices (all 17 outfits):** Update `pricePkr` and set `isPlaceholderPrice: false` in `src/data/products.ts`.
4. **Unconfirmed Sizes (7 outfits) & Exact Measurements (all 17 outfits):**
   - Confirm sizes for `amj-009`–`amj-012` and `amj-014`–`amj-016` (`isPlaceholderSize: true`).
   - Specifically double-check **`amj-011`** and **`amj-012`** — their model photos are named `32_1.jpeg` and `32_2.jpeg`, while they are currently listed as Size `30`.
   - Provide **Size 18** measurements for **`amj-006`** (not on the original `size chart.jpeg`).
   - Provide exact **shirt length** (and confirm all other inches) per outfit, then set `isConfirmed: true`.
5. **Stock Quantities:** All in-stock outfits default to `quantityInStock: 1` (sold-out `amj-003` and `amj-004` are `0`). Update if you have multiple ready pieces in the same size (especially `amj-006`).
6. **Fabric Care Instructions & Authenticity Photos:** Add wash/care notes, founder story (`src/app/about/page.tsx`), and real behind-the-scenes sewing/packaging photos (`src/app/craftsmanship/page.tsx`).
7. **Shipping, COD, Mystery Gift & Policies:** Confirm shipping rate/free-shipping threshold, delivery window, Cash on Delivery terms, Mystery Gift wording, and approve the Shipping, Returns & Exchange, and Privacy policies.
8. **Photography Still Needed:** Every outfit currently has one model photo and one or two product photos. These would strengthen the site:
   - A real front and side-on photo of each outfit on its hanger, to replace the computer-made ones on the homepage rail.
   - A new flat photo of the Plum Panel Kurta (`amj-015`). In the current one its flower print looks like small skulls up close. The Cocoa Lace Kurta (`amj-016`) has a similar print.
   - Wide (landscape) photos of children wearing the clothes, for the homepage opening on large screens.
   - Close-ups of lace, buttons, embroidery and fabric for each product page.
   - A back view of each outfit.
   - Summer outfits. The Summer collection has no products yet, so its cover borrows a winter outfit.
   - Use simple file names for new photos (`35.jpeg`, `35-back.jpeg`). A comma in the name stops the photo loading on the live site.
9. **Brand Assets & Domain:** Provide a transparent PNG/WebP logo + favicon mark, and confirm whether you want a Summer/Hand-Embroidered restock before launch.

## 4. Production Infrastructure (If Moving Beyond WhatsApp)
- **Domain, Hosting & Metadata:** Deploy to Vercel/Netlify with a custom domain and add `metadataBase` in `src/app/layout.tsx` for absolute Open Graph preview URLs.
- **Newsletter Backend:** Currently the footer newsletter form (`NewsletterForm.tsx`) is a local demo state — connect Formspree, Mailchimp, Resend, or remove before launch.
- **Database, Payments & Courier (Optional Future):** Needed only for live multi-user inventory, online card/JazzCash/EasyPaisa payments, or automated TCS/Leopards/Trax booking.

## Writing Rules
- One message per screen. Headings of five words or fewer, then a button.
- One word per thing: **Delivery** (not shipping), **Customize** (not custom stitch), **outfit**, **bag**, **wishlist**. The page address `/policies/shipping` and the WhatsApp order text keep their old wording.
- Product `description`: one sentence of about 14 words or fewer, naming only what a parent can see in the photo.
- Answers under Questions stay in view, so keep each to a sentence or two.
- Never name what is inside the surprise gift.

## Outfit Names Shortened (December 2026)
Page addresses did not change. To restore a name, edit `name` in `src/data/products.ts`.

| Id | Before | Now |
| --- | --- | --- |
| amj-001 | Marigold & Midnight Floral Ruffle Frock | Marigold Ruffle Frock |
| amj-002 | Emerald Botanical Vine Yoke Frock | Emerald Vine Frock |
| amj-003 | Sage Geometric & Black Collar Kurta | Sage Black-Collar Kurta |
| amj-004 | Mustard Mirror-Work Frill Collar Set | Mustard Mirror-Work Set |
| amj-005 | Sage Geometric Circle-Lace Kurta Set | Sage Circle-Lace Kurta |
| amj-006 | Midnight & Gold Appliqué Kurta Set | Midnight & Gold Kurta |
| amj-007 | Olive & Teal Floral Cropped Jacket Frock | Olive Jacket Frock |
| amj-008 | Mint Floral Frock & Cropped Jacket Set | Mint Jacket Frock |
| amj-009 | Emerald Geometric Peplum & Wide-Leg Set | Emerald Peplum Set |
| amj-010 | Crimson Ivory-Buti Kurta & Trouser | Crimson Buti Kurta |
| amj-011 | Olive Botanical Yoke-Pleated Set | Olive Botanical Kurta |
| amj-012 | Earthy Vine Yoke-Pleated Kurta Set | Earthy Vine Kurta |
| amj-013 | Camel & Sage Collared Flared Frock | Camel Collared Frock |
| amj-014 | Turquoise Koti-Overlay Floral Set | Turquoise Koti Frock |
| amj-015 | Plum & Teal Princess-Panel Kurta Set | Plum Panel Kurta |
| amj-016 | Cocoa & Teal Buti Lace Kurta Set | Cocoa Lace Kurta |
| amj-017 | Emerald Botanical A-Line Kurta Set | Emerald Leaf Kurta |
