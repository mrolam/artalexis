# Art Alexis — artalexis.com (static site, GitHub Pages ready)

Plain HTML/CSS/JS. No build step, no backend. NOT published yet.

Pages: `index.html` (Home) · `about.html` · `shop.html` (Art for Sale) · `custom.html` (Custom Art Request) · `contact.html`

## Files you edit
- `images/logo.jpg` – THE logo (swap this one file, keep the name). `images/mark.jpg` = small birds mark in the nav, `images/favicon.png` = tab icon, `images/branch.jpg` = divider.
- `site-config.js` – email, Instagram, ONE form endpoint, upload limits, request-form dropdowns, preview banner on/off
- `products.js`    – the shop (instructions in comments at the top)
- `gallery.js`     – gallery photos (home page)
- the `.html` pages – copy. Placeholder text has class="ph"; add `?ph` to a page URL (e.g. about.html?ph) to highlight everything still to replace.

## Add a product / buy link
1. Put the photo in `assets/`.
2. Copy a block in `products.js`, set `id`, `title`, `price`, `image`, `description`; remove `placeholder: true`.
3. Create a Stripe Payment Link (Dashboard → Payment Links; collect shipping address; optionally limit to 1 purchase) and paste the `https://buy.stripe.com/...` URL into `buyLink`. Square / PayPal / Etsy links work the same.
- `buyLink: ""` → "Coming soon" · `sold: true` → "Sold" · `hidden: true` → not shown
- Home page shows up to 4 items (available first).

## Forms (Custom Art Request with photo upload + Contact)
Both forms post to the single `formEndpoint` in `site-config.js` (multipart, files in field `reference_images`, plus hidden `form_type`).
Until it is set, the forms show a "form coming soon – email us" notice and the buttons are disabled.
Free services that accept uploads: **Basin** (100 MB free, 1 form) or **Forminit** (100 MB free, 1 form) – best fit since one endpoint serves both forms; FormSubmit is free/unlimited but only 10 MB per submission. Formspree and Web3Forms do NOT allow uploads on free plans.

## Preview locally
`python3 -m http.server 8000` in this folder → http://localhost:8000

## Launch checklist
- `previewBanner: false`; replace placeholder copy, photos, email, Instagram, prices, shipping text
- GitHub Pages: add a `CNAME` file containing `artalexis.com`; Porkbun DNS: A records 185.199.108.153 / .109.153 / .110.153 / .111.153 + CNAME www → <user>.github.io
