/* ============================================================
   ART ALEXIS – SHOP PRODUCTS  (edit this file to run the shop)
   ============================================================
   To ADD a product: copy one block, give it a new `id`, and fill it in.
   To SELL it:       paste a checkout link into `buyLink`
                     (Stripe Payment Link – preferred, or a Square / PayPal.me /
                      Etsy / any checkout URL). No backend needed.
   When SOLD:        set `sold: true`  → card shows "Sold", button is disabled.
   No link yet?      leave `buyLink: ""` → button shows "Coming soon".
   Hide a product:   set `hidden: true` (or delete the block).
   Photos:           drop the image in /assets and point `image` at it.
                     `placeholder: true` shows a small "Sample" tag – remove it
                     once the item is real.

   Stripe tip: Dashboard → Payment Links → New. Add the product + price, turn on
   "Collect shipping address" (physical art), copy the link (https://buy.stripe.com/...)
   and paste it below. One link per one-of-a-kind piece; after it sells, set sold:true
   (or in Stripe set the link to "limit to 1 purchase" so it can't be bought twice).
*/
window.PRODUCTS = [
  {
    id: "birds-on-driftwood",
    title: "Two Birds on Driftwood",                      // PLACEHOLDER
    price: 85,                                             // PLACEHOLDER (USD)
    image: "assets/prod-birds.jpg",                        // PLACEHOLDER image
    description: 'Frosted sea glass birds on a real driftwood branch. 8" x 10" white shadow box. One of a kind.',
    buyLink: "",        // e.g. "https://buy.stripe.com/xxxxxxxx"
    sold: false,
    placeholder: true
  },
  {
    id: "sea-glass-heart",
    title: "Sea Glass Heart & Paw",                        // PLACEHOLDER
    price: 60,
    image: "assets/prod-heart.jpg",
    description: 'A seafoam sea glass heart with little teal paw pads on driftwood. 5" x 7" shadow box.',
    buyLink: "",
    sold: false,
    placeholder: true
  },
  {
    id: "sailboat-shadow-box",
    title: "Sea Glass Sailboat",                           // PLACEHOLDER
    price: 95,
    image: "assets/prod-wave.jpg",
    description: 'Sails of frosted white and pale green glass riding a wave of teal pebbles. 10" x 10" shadow box.',
    buyLink: "",
    sold: true,         // shows the "Sold" state
    placeholder: true
  },
  {
    id: "pet-portrait-print",
    title: "Pet Portrait – Ready-Made Print",             // PLACEHOLDER
    price: 35,
    image: "assets/prod-pet.jpg",
    description: 'Pencil & watercolor pet portrait print, framed in white. For a custom one of YOUR pet, see Custom Pet Portraits above.',
    buyLink: "",
    sold: false,
    placeholder: true
  }
];
