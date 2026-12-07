/* ============================================================
   ART ALEXIS – SITE SETTINGS  (edit this file, not the HTML)
   Logo: replace images/logo.jpg (same filename) to swap the logo everywhere.
   ============================================================ */
window.SITE = {
  // Small "preview / sample content" bar on every page. Set false at launch.
  previewBanner: true,

  // Contact details (PLACEHOLDERS – replace with Alexis's real ones)
  email: "hello@artalexis.com",                          // PLACEHOLDER
  instagramHandle: "artalexis",                          // PLACEHOLDER (no @)
  instagramUrl: "https://instagram.com/artalexis",       // PLACEHOLDER

  // ONE form endpoint used by BOTH forms (Contact + Custom Art Request).
  // Paste the URL from your form service, e.g.
  //   Basin      "https://usebasin.com/f/xxxxxxxxxxxx"   (free: 100 MB of file uploads)
  //   Forminit   "https://forminit.com/f/xxxxxxxxxxxx"   (free: 100 MB of file uploads)
  //   FormSubmit "https://formsubmit.co/ajax/hello@artalexis.com" (free, 10 MB of files per form)
  // Every message includes a hidden "form_type" field ("contact" or "custom-art-request")
  // so you can tell them apart in the one inbox.
  // Leave "" and the forms show a friendly "form coming soon – email us" notice instead.
  formEndpoint: "",

  // Reference-photo upload limits (keep under your service's cap)
  maxFiles: 8,
  maxTotalMB: 10,

  // Custom Art Request dropdowns. Edit freely (all prices are PLACEHOLDERS).
  requestTypes: [
    { value: "pet-portrait", label: "Pet portrait (pencil & watercolor)" },
    { value: "sea-glass",    label: "Sea glass piece (shadow box)" },
    { value: "other",        label: "Something else" }
  ],
  sizes: {
    "pet-portrait": [
      '5" x 7" – one pet (from $45)', '8" x 10" – one pet (from $70)',
      '8" x 10" – two pets (from $110)', '11" x 14" – one pet (from $120)', "Not sure yet"
    ],
    "sea-glass": [
      '5" x 7" shadow box (from $60)', '8" x 10" shadow box (from $85)',
      '10" x 10" shadow box (from $95)', '12" x 16" shadow box (from $140)', "Not sure yet"
    ],
    "other": [ "Not sure yet" ]
  },
  budgets: [ "Under $50", "$50 – $100", "$100 – $200", "$200+", "Not sure yet" ]
};
