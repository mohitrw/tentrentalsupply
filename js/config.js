/**
 * Shiv Shankar Tent House — Central Site Configuration
 * Update phone, WhatsApp, email, maps link, timings, and media lists here.
 */
window.SITE_CONFIG = {
  businessName: "Shiv Shankar Tent House",
  shortName: "Shiv Shankar",
  tagline: "Tent Rental Supply",

  // Live contact details
  phoneDisplay: "+91 96360 64920",
  phoneHref: "tel:+919636064920",
  whatsappNumber: "916350568581", // digits only, with country code (no + or spaces)
  whatsappMessage: [
    "Hello Shiv Shankar Tent House! 🙏",
    "Thank you for reaching out — we're happy to help make your celebration memorable.",
    "",
    "How can we assist you today?",
    "1. Book complete event planning & tent decoration",
    "2. Rent catering utensils or event items",
    "3. Check item availability & per-day rates",
    "",
    "Please reply with your event date & requirement!",
    "",
    "──────────────",
    "",
    "नमस्ते शिव शंकर टेंट हाउस! 🙏",
    "संपर्क करने के लिए धन्यवाद — आपके समारोह को यादगार बनाने के लिए हम तैयार हैं।",
    "",
    "आज हम आपकी क्या मदद कर सकते हैं?",
    "1. संपूर्ण इवेंट प्लानिंग और टेंट सजावट बुक करना",
    "2. कैटरिंग का सामान या इवेंट आइटम्स किराये पर लेना",
    "3. सामान की उपलब्धता और प्रति-दिन किराया जानना",
    "",
    "कृपया अपनी तारीख और आवश्यकता लिखकर भेजें!"
  ].join("\n"),
  email: "tentrentalsupply@gmail.com",
  googleMapsUrl: "https://maps.app.goo.gl/NguFEu75Vr39JoX39",

  // Enquiry form (Web3Forms) — paste your access key below when ready
  enquiry: {
    endpoint: "https://api.web3forms.com/submit",
    accessKey: "",
    subject: "New Enquiry — Shiv Shankar Tent House"
  },

  // Business timings (IST)
  timings: {
    openHour: 9,
    closeHour: 22,
    label: "9:00 AM - 10:00 PM",
    days: "Monday - Sunday"
  },

  // Loading screen timing (ms)
  // Current setting matches the 0.5–1.0s quick launch feel (PRD notes 1200–2500ms if you prefer slower).
  loader: {
    durationMs: 1000,
    fadeMs: 420
  },

  // Hero photo stack (right column, top to bottom, behind header)
  heroPhotos: [
    { src: "./Media/Images/Hero1.jpg", alt: "Grand red and ivory draped event hall setup" },
    { src: "./Media/Images/Hero2.jpg", alt: "Wedding stage with white drapes and floral border" },
    { src: "./Media/Images/Hero3.jpg", alt: "Outdoor lavender A-frame canopy tent setup" },
    { src: "./Media/Images/hero4.jpg", alt: "Draped floral walkway entrance with red carpet" },
    { src: "./Media/Images/Hero5.jpg", alt: "Traditional marigold and rose floral arch stage" }
  ],

  // Glimpses Of Our Work — Initial 5 bento photo slots (distinct photos)
  glimpsesInitial: [
    { src: "./Media/Images/Img6.jpg", alt: "Grand red and white floral wedding stage at twilight" },
    { src: "./Media/Images/Hero1.jpg", alt: "Red and ivory draped celebration hall" },
    { src: "./Media/Images/Hero2.jpg", alt: "Wide white floral wedding stage with golden sofa" },
    { src: "./Media/Images/Img7.jpg", alt: "Orange draped festive pandal setup" },
    { src: "./Media/Images/Hero3.jpg", alt: "Outdoor lavender A-frame canopy tent with palms" }
  ],

  // Full photo pool for random 3–5s crossfades (no duplicates shown at once)
  glimpsesPool: [
    { src: "./Media/Images/Img1.jpg", alt: "Grand floral entrance gate setup" },
    { src: "./Media/Images/Img2.jpg", alt: "Happy Birthday balloon and floral stage" },
    { src: "./Media/Images/Img3.jpg", alt: "Classic red and white wedding stage" },
    { src: "./Media/Images/Img4.jpg", alt: "Yellow and crimson floral mandap stage" },
    { src: "./Media/Images/Img5.jpg", alt: "Evening wedding stage with floral ceiling" },
    { src: "./Media/Images/Img6.jpg", alt: "Grand red and white floral wedding stage at twilight" },
    { src: "./Media/Images/Img7.jpg", alt: "Orange draped festive pandal setup" },
    { src: "./Media/Images/Img8.jpg", alt: "Colorful festive tent interior with seating" },
    { src: "./Media/Images/Img9.jpg", alt: "Night wedding stage with vibrant floral lighting" },
    { src: "./Media/Images/Hero1.jpg", alt: "Red and ivory draped celebration hall" },
    { src: "./Media/Images/Hero2.jpg", alt: "Wide white floral wedding stage with golden sofa" },
    { src: "./Media/Images/Hero3.jpg", alt: "Outdoor lavender A-frame canopy tent with palms" },
    { src: "./Media/Images/hero4.jpg", alt: "Draped floral walkway entrance with red carpet" },
    { src: "./Media/Images/Hero5.jpg", alt: "Traditional marigold and rose floral arch stage" }
  ],

  // Videos played sequentially in the Glimpses grid (muted, inline, looped).
  // Larger WA0025 (28 MB) & WA0026 (62 MB) can be added here after compressing.
  glimpsesVideos: [
    "./Media/Videos/VID-20250625-WA0022.mp4",
    "./Media/Videos/VID-20250625-WA0023.mp4"
  ],
  glimpsesVideoPoster: "./Media/Images/Img9.jpg"
};
