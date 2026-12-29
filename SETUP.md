# Bakery website template: new client setup guide

Target: a new bakery's site live in under one working day.
Everything about the shop lives in **one file: `site.config.js`**. You should not need to touch any other code.

## What the site includes
- **Home**: hero, open/closed badge (live, in Indian time), highlights, bestsellers, about, photo strip, reviews, FAQ, map and hours
- **Menu & prices**: categories, search, eggless filter, size buttons with prices, "Add" to order
- **Order on WhatsApp**: the order drawer builds a ready-to-send WhatsApp message with items, sizes, quantities, total, pickup or delivery, date, time, address and a note
- **Gallery**: filter by tag, tap to open full screen, arrow keys and swipe buttons
- **Contact & custom orders**: form with checks that sends on WhatsApp (or by email if you add a free Web3Forms key), Google map, directions and call buttons
- A floating WhatsApp button on every page, SEO tags and Google "Bakery" business data, a friendly 404 page
- Works on phones first. No database, no monthly server cost: it is a static site.

## Before you start: collect from the client (send them this list)
1. Shop name, and logo as a PNG (transparent background if possible)
2. Two or three brand colours (or a photo of their signboard/box)
3. Phone number and WhatsApp number (can be the same)
4. Full address and their Google Maps listing name
5. Opening hours for each day
6. Menu: item names, short description, sizes and prices, eggless or not
7. 8 to 20 good photos of their cakes (WhatsApp photos are fine; ask for the "original" quality)
8. A short "about us" (3 to 4 lines) and 3 real Google reviews they are happy to show
9. Email, Instagram and Facebook links (optional)
10. The domain they want (e.g. `sharmabakers.in`), or you buy one for them

## Step by step (about 3 to 5 hours)
1. **Copy the template** into a new folder (or a new GitHub repo) named after the client.
2. **Photos**: resize to about 1200 px wide (use squoosh.app, keep each under 300 KB), save into `public/photos/`, e.g. `public/photos/truffle.jpg`. Put the logo at `public/logo.png`.
3. **Open `site.config.js` and go top to bottom:**
   - `demo.enabled` → **`false`** (removes the "sample site" strip and lets Google index the site)
   - `business` → name, tagline, `logo: '/logo.png'`, description, real domain in `url`
   - `theme` → colours. `primary` is the big colour band and buttons, `primaryInk` is text on it (use dark if primary is light, white if primary is dark). Fonts are any names from fonts.google.com.
   - `contact` → phone, `whatsapp` as digits with 91 in front (e.g. `919876543210`), address lines, `mapQuery`
   - `hours` → one line per day. Add `closed: true` for a weekly holiday.
   - `home` → hero text, highlights, about text, `heroImage` (a photo path or a menu item id), `featuredIds`
   - `menuCategories` and `menu` → for each item add `photo: '/photos/truffle.jpg'`. Items without a photo show a drawn cake.
   - `gallery` → `{ caption, tag, photo }` for each photo
   - `reviews` → real reviews only; set `reviewsLabel: ''` (or e.g. 'From Google reviews')
   - `order` → same-day cut-off, days needed for custom cakes, time slots and the delivery note
   - `faq` and `seo`
4. **Check it on your computer**: `npm install` (first time only), then `npm run dev` and open http://localhost:3000 on desktop, and on your phone using your computer's IP. Tap through every page, add two items and press "Send order on WhatsApp" to check the number.
5. **Build**: `npm run build`. This creates the finished site in the `out/` folder.
6. **Go live (free)**, either:
   - **Vercel**: push the folder to GitHub, import it at vercel.com/new, press Deploy. Or
   - **Netlify**: drag the `out/` folder onto app.netlify.com/drop.
7. **Connect the domain** in Vercel/Netlify → Domains, and add the DNS records they show at the domain seller.
8. **After launch**: add the site link to the client's Google Business Profile, Instagram bio and WhatsApp Business profile.

## Optional: email for the contact form
By default the contact form opens WhatsApp with the message filled in. To also get messages by email, create a free access key at web3forms.com with the client's email and paste it into `contact.web3formsKey`.

## Monthly plan tasks (what the client pays monthly for)
Price and menu updates, festive banners and photos (edit `site.config.js`, rebuild, redeploy: 10 minutes), domain renewal reminder, and a quick monthly check that WhatsApp, map and form still work.

## Quick checks before handing over
- [ ] `demo.enabled` is `false`
- [ ] No sample text left (search the config for "Sample" and "example")
- [ ] WhatsApp order reaches the client's phone
- [ ] Map shows the right shop; "Get directions" opens it
- [ ] Every page looks right on a phone
- [ ] Reviews are real and the client agreed to show them
