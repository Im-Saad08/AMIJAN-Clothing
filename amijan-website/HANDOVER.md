# AMIJAN Website — Handover & Pre-Launch Checklist

This Next.js + React + Tailwind CSS website was built from the AMIJAN design brief and supplied brand assets.

## 1. Central Editable Files
- **Brand, WhatsApp, Mystery Gift, Shipping, Collections & FAQs:** `src/data/site-config.ts`
- **Product Catalogue (PKR Prices, Sizes, Photos, Stock Status):** `src/data/products.ts`
- **Draft Policies:** `src/app/policies/shipping/page.tsx`, `src/app/policies/returns/page.tsx`, `src/app/policies/privacy/page.tsx`

## 2. Items Requiring Store-Owner Confirmation Before Launch
1. **WhatsApp Number:** Currently set to placeholder `123456789` in `src/data/site-config.ts`. Replace `whatsappNumber` (e.g. `92300xxxxxxx`) and `displayPhone` before going live.
2. **Product PKR Prices:** All current prices are marked `isPlaceholderPrice: true` (Draft price). Update `pricePkr` and set `isPlaceholderPrice: false` once final prices are confirmed.
3. **Product Sizes & Photo Pairing:**
   - Sizes `30` and `32` were confirmed from filenames `30_1`, `30_2`, `32_1`, `32_2`.
   - Other outfits have `isPlaceholderSize: true` — confirm exact available sizes.
   - Currently each of the 11 supplied photos is listed as its own distinct outfit (never mixed across outfits). When matching model + flat-lay pairs are supplied for the same dress, add them to that outfit's `images` array.
4. **Social Links & Email:** Add Instagram URL, Facebook URL, and business email in `src/data/site-config.ts`.
5. **Policies & Mystery Gift:** Review and approve the Shipping, Returns & Exchange, Privacy Policy drafts, and Mystery Gift wording.

## 3. Infrastructure Needed If Moving Beyond WhatsApp Ordering
- **Custom Domain & Hosting:** Register `amijan.com` (or `iloveamijan.com` / `wearamijan.com`) and deploy to Vercel or Netlify.
- **Database & Order Management (Future):** Needed only if you want automated online inventory tracking, admin dashboard login, or order history instead of WhatsApp ordering.
- **Payment Gateway & Courier API (Future):** Needed only if you later enable online card/JazzCash/EasyPaisa payments or automated TCS/Leopards/Trax booking.
