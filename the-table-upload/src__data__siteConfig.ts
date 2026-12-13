/**
 * THE TABLE — site configuration
 * ------------------------------------------------------------------
 * Every business detail on the website comes from this one file.
 * Edit the values below and the whole site updates; no other file
 * needs to change for a normal client hand-over.
 *
 * Look for "REPLACE WITH CLIENT DETAILS" — those are the values that
 * must change before the site goes live for a real restaurant.
 * See CLIENT-DETAILS-GUIDE.md in the project root for a walkthrough.
 */

export type MenuCategoryId = "starters" | "mains" | "desserts" | "drinks";

export type MenuItem = {
  name: string;
  description: string;
  /** Plain number, no currency sign or commas. 6500 shows as ₦6,500. */
  price: number;
  category: MenuCategoryId;
  /** Optional photo from /public/images. Leave out for a text-only card. */
  image?: string;
  /** Short labels such as "Spicy", "Vegetarian", "House favourite". */
  tags?: string[];
};

export type SocialPlatform = "instagram" | "facebook" | "tiktok" | "x";

export const siteConfig = {
  // ── Restaurant ─────────────────────────────────────────────────────
  restaurant: {
    // REPLACE WITH CLIENT DETAILS
    name: "THE TABLE",
    // Small line shown under the logo and in the footer.
    // REPLACE WITH CLIENT DETAILS
    descriptor: "Lagos kitchen",
    // One or two sentences used in the footer and search results.
    // REPLACE WITH CLIENT DETAILS
    description:
      "A Lagos dining room where Nigerian classics share the table with Asian noodle and rice bowls. Generous plates, made for passing around.",
    // REPLACE WITH CLIENT DETAILS
    city: "Victoria Island, Lagos",
  },

  // ── Search engines & browser tab ───────────────────────────────────
  seo: {
    title: "THE TABLE | Lagos kitchen",
    description:
      "Nigerian favourites and Asian bowls in Victoria Island, Lagos. See the menu, today's offers and request a table.",
    // Keep true while this is a demo so search engines skip it.
    // Set to false when the site goes live for a real restaurant.
    hideFromSearchEngines: true,
  },

  // ── Demo label ─────────────────────────────────────────────────────
  demo: {
    // Set to false to remove the small "Demo website" label.
    showLabel: true,
    labelText: "Demo website",
    labelDetail: "Sample menu, prices and photos. Bookings are not sent anywhere.",
  },

  // ── Branding ───────────────────────────────────────────────────────
  // Hex colours. The whole site is built from these five.
  branding: {
    colors: {
      background: "#F3ECE2", // page background (linen)
      surface: "#FBF7F1", // cards and form fields
      text: "#2B211C", // headings and body text (charcoal brown)
      accent: "#A94B2A", // buttons, links, highlights (terracotta)
      highlight: "#D9873E", // small details (palm-oil orange)
      dark: "#1F1915", // dark sections and footer (tabletop)
    },
    logo: {
      // Leave as "" to use the built-in THE TABLE mark.
      // To use the client's own logo, put the file in /public/images
      // and write its path here, e.g. "/images/client-logo.png".
      // REPLACE WITH CLIENT DETAILS
      imagePath: "",
    },
  },

  // ── Contact ────────────────────────────────────────────────────────
  contact: {
    heading: ["Come and find us.", "The door’s open."],
    // REPLACE WITH CLIENT DETAILS
    addressLines: ["12 Example Close", "Victoria Island, Lagos"],
    // Paste the restaurant's Google Maps share link here.
    // REPLACE WITH CLIENT DETAILS
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Victoria+Island+Lagos",
    // How the number is shown, and the version used for tap-to-call.
    // REPLACE WITH CLIENT DETAILS
    phoneDisplay: "+234 800 000 0000",
    phoneLink: "+2348000000000",
    // WhatsApp number in international format, digits only (no +).
    // REPLACE WITH CLIENT DETAILS
    whatsappNumber: "2348000000000",
    whatsappMessage: "Hello THE TABLE, I have a question about",
    // REPLACE WITH CLIENT DETAILS
    email: "hello@thetable.example",
    // REPLACE WITH CLIENT DETAILS
    hours: [
      { days: "Monday", time: "Closed" },
      { days: "Tuesday – Thursday", time: "12:00 – 22:00" },
      { days: "Friday – Saturday", time: "12:00 – 23:30" },
      { days: "Sunday", time: "13:00 – 21:00" },
    ],
  },

  // ── Social media ───────────────────────────────────────────────────
  // Remove a line to hide that icon. Platforms: instagram, facebook, tiktok, x.
  // REPLACE WITH CLIENT DETAILS
  social: [
    { platform: "instagram", label: "Instagram", url: "https://instagram.com/" },
    { platform: "facebook", label: "Facebook", url: "https://facebook.com/" },
    { platform: "tiktok", label: "TikTok", url: "https://tiktok.com/" },
  ] as { platform: SocialPlatform; label: string; url: string }[],

  // ── Navigation ─────────────────────────────────────────────────────
  // Each link scrolls to a section on the page.
  nav: [
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Offers", href: "#offers" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],

  // ── Home (hero) ────────────────────────────────────────────────────
  hero: {
    kicker: "Nigerian classics and Asian bowls in Victoria Island, Lagos",
    headline: ["Pull up a chair.", "We’ll bring the pepper."],
    intro:
      "Smoky party jollof, slow-cooked egusi and bowls of rich ramen, served at one long table in the middle of Lagos. Come hungry, bring friends, order too much.",
    primaryButton: { label: "Explore our menu", href: "#menu" },
    secondaryButton: { label: "Book a table", href: "#reservations" },
    // The three round "plates" on the hero. Square photos work best.
    plates: [
      { src: "/images/plate-ramen.jpg", alt: "Overhead view of shoyu ramen with sliced beef, soft eggs and spring onion" },
      { src: "/images/plate-jollof.jpg", alt: "Party jollof rice with grilled chicken and fried plantain" },
      { src: "/images/plate-egusi.jpg", alt: "Egusi soup with assorted meat in a white bowl" },
    ],
  },

  // ── About ──────────────────────────────────────────────────────────
  about: {
    heading: ["Two kitchens,", "one long table."],
    // REPLACE WITH CLIENT DETAILS
    intro:
      "THE TABLE began with a simple argument between friends: which is the better comfort food, a pot of jollof or a bowl of ramen? We stopped arguing and put both on the menu.",
    // REPLACE WITH CLIENT DETAILS
    story: [
      "Our cooks grew up on Lagos street food and trained in noodle bars. You can taste both in everything we make: suya spice rubbed into ramen beef, kimchi folded through fried rice, pepper soup broth poured over dumplings.",
      "Everything is cooked to share. Plates land in the middle of the table and get passed around, the way Sunday lunch works at home.",
    ],
    atmosphere: {
      heading: "The room",
      text: "Warm timber, low lamps and one long communal table for big groups, with quieter corners for two. Afrobeats early in the evening, slower music after nine.",
      // Short facts shown as a list beside the photos.
      facts: [
        { label: "Seats", value: "60 guests" },
        { label: "Long table", value: "Up to 16" },
        { label: "Private dining", value: "On request" },
      ],
    },
    images: [
      { src: "/images/interior-ramen-bar.jpg", alt: "Dining room with timber chairs, paper lanterns and a glowing noodle-bowl neon sign" },
      { src: "/images/table-sharing.jpg", alt: "Four friends sharing small plates around a tiled table" },
    ],
  },

  // ── Menu ───────────────────────────────────────────────────────────
  menu: {
    heading: "The menu",
    intro: "Made for sharing. Order a few plates each and pass them round.",
    currency: "₦",
    // Shown under the menu. Keep this while prices are placeholders.
    note: "Sample menu for this demo. All dishes and prices are placeholders, not real prices.",
    categories: [
      { id: "starters", label: "Starters" },
      { id: "mains", label: "Main courses" },
      { id: "desserts", label: "Desserts" },
      { id: "drinks", label: "Drinks" },
    ] as { id: MenuCategoryId; label: string }[],
    // REPLACE WITH CLIENT DETAILS (dishes, descriptions and prices)
    items: [
      // Starters
      { category: "starters", name: "Suya beef skewers", description: "Flame-grilled beef in yaji spice, raw onion, tomato and a squeeze of lime.", price: 6500, image: "/images/starter-suya.jpg", tags: ["Spicy"] },
      { category: "starters", name: "Pepper soup dumplings", description: "Pork and prawn dumplings in a hot, fragrant pepper soup broth.", price: 7000, image: "/images/starter-dumplings.jpg", tags: ["Spicy"] },
      { category: "starters", name: "Dodo sesame bites", description: "Caramelised ripe plantain, toasted sesame and a sweet chilli glaze.", price: 4500, image: "/images/starter-dodo.jpg", tags: ["Vegetarian"] },
      { category: "starters", name: "Crispy prawn spring rolls", description: "Four rolls with a tamarind and scotch bonnet dipping sauce.", price: 6000, image: "/images/starter-spring-rolls.jpg" },
      // Main courses
      { category: "mains", name: "Smoky party jollof", description: "Firewood-style jollof rice, grilled chicken and fried plantain.", price: 9500, image: "/images/jollof.jpg", tags: ["House favourite"] },
      { category: "mains", name: "Egusi with pounded yam", description: "Melon seed soup with spinach, assorted meat and smoked fish.", price: 10500, image: "/images/egusi.jpg" },
      { category: "mains", name: "Suya beef shoyu ramen", description: "Soy broth, wheat noodles, suya-spiced beef, soft eggs and spring onion.", price: 12000, image: "/images/ramen-beef.jpg", tags: ["House favourite"] },
      { category: "mains", name: "Chicken katsu miso ramen", description: "Rich miso broth with crisp panko chicken, egg and nori.", price: 12500, image: "/images/ramen-katsu.jpg" },
      { category: "mains", name: "Sesame stir-fried noodles", description: "Wok-tossed noodles, glazed chicken, spring onion and toasted sesame.", price: 9000, image: "/images/noodles.jpg" },
      { category: "mains", name: "Kimchi fried rice", description: "Spicy kimchi rice topped with a crispy fried egg and nori.", price: 8500, image: "/images/kimchi-rice.jpg", tags: ["Spicy"] },
      // Desserts
      { category: "desserts", name: "Molten chocolate cake", description: "Warm dark chocolate cake with a soft centre and vanilla ice cream.", price: 5500, image: "/images/dessert-lava-cake.jpg" },
      { category: "desserts", name: "Puff-puff and coconut caramel", description: "Warm, fluffy puff-puff with a salted coconut caramel for dipping.", price: 4000, image: "/images/dessert-puff-puff.jpg", tags: ["Vegetarian"] },
      { category: "desserts", name: "Mango sticky rice", description: "Sweet coconut rice, fresh mango and toasted sesame.", price: 4500, image: "/images/dessert-mango-sticky-rice.jpg", tags: ["Vegetarian"] },
      // Drinks
      { category: "drinks", name: "Zobo spritz", description: "Chilled hibiscus with ginger, dried orange and sparkling water.", price: 3000, image: "/images/drink-zobo.jpg", tags: ["Alcohol-free"] },
      { category: "drinks", name: "Mango lassi", description: "Ripe mango blended with yoghurt and a pinch of cardamom.", price: 3500, image: "/images/drink-mango.jpg" },
      { category: "drinks", name: "Chapman", description: "The Lagos classic: citrus, bitters and cucumber over ice.", price: 3000, image: "/images/drink-chapman.jpg" },
      { category: "drinks", name: "Lemongrass iced tea", description: "Cold-brewed with fresh ginger and honey.", price: 2500, image: "/images/drink-iced-tea.jpg", tags: ["Alcohol-free"] },
    ] as MenuItem[],
  },

  // ── Special offers ─────────────────────────────────────────────────
  offers: {
    heading: "This week at the table",
    intro: "Sample offers to show how promotions look on the site.",
    // Shown on every offer card. Keep it while offers are not real.
    sampleLabel: "Sample offer",
    // REPLACE WITH CLIENT DETAILS
    items: [
      {
        title: "Weekday lunch bowl",
        description: "Any ramen or rice bowl with a zobo or iced tea.",
        price: "₦12,000",
        when: "Tuesday – Friday, 12:00 – 15:00",
        image: "/images/ramen-katsu.jpg",
      },
      {
        title: "Sunday jollof table",
        description: "A sharing platter of jollof, grilled chicken, plantain and two sides for four people.",
        price: "₦38,000",
        when: "Sundays, all day",
        image: "/images/jollof.jpg",
      },
      {
        title: "Late plates",
        description: "Half price on all starters when you sit down after 21:00.",
        price: "50% off starters",
        when: "Friday – Saturday, from 21:00",
        image: "/images/table-candlelit.jpg",
      },
    ],
  },

  // ── Gallery ────────────────────────────────────────────────────────
  gallery: {
    heading: "From our table",
    intro: "Sample photography for this demo.",
    // "wide" photos take two columns on larger screens.
    // REPLACE WITH CLIENT DETAILS (the restaurant's own photos)
    items: [
      { src: "/images/table-candlelit.jpg", alt: "Friends at a candlelit dinner table", caption: "Friday nights", wide: true },
      { src: "/images/ramen-beef.jpg", alt: "Shoyu ramen with beef and soft eggs", caption: "Suya beef shoyu ramen" },
      { src: "/images/drink-zobo.jpg", alt: "Glass of deep red zobo with dried orange", caption: "Zobo spritz" },
      { src: "/images/egusi.jpg", alt: "Egusi soup with assorted meat", caption: "Egusi" },
      { src: "/images/interior-evening.jpg", alt: "Dining room with plants and soft evening lighting", caption: "The dining room", wide: true },
      { src: "/images/kimchi-rice.jpg", alt: "Kimchi fried rice with a fried egg", caption: "Kimchi fried rice" },
      { src: "/images/dessert-lava-cake.jpg", alt: "Molten chocolate cake with ice cream", caption: "Molten chocolate cake" },
      { src: "/images/noodles.jpg", alt: "Stir-fried noodles in a dark bowl with chopsticks", caption: "Sesame noodles" },
      { src: "/images/drink-mango.jpg", alt: "Mango lassi beside a fresh cut mango", caption: "Mango lassi" },
      { src: "/images/interior-ramen-bar.jpg", alt: "Timber dining room under paper lanterns", caption: "The lantern room" },
    ],
  },

  // ── Reservations ───────────────────────────────────────────────────
  reservations: {
    heading: ["Save us", "a seat."],
    intro: "Tell us when you’re coming and we’ll get the table ready.",
    // Largest party the form accepts. Bigger groups are asked to call.
    maxGuests: 12,
    // Times offered in the form.
    // REPLACE WITH CLIENT DETAILS
    timeSlots: ["12:00", "12:30", "13:00", "13:30", "14:00", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"],
    // Days the restaurant is closed (0 = Sunday … 6 = Saturday). The form blocks these dates.
    closedWeekdays: [1],
    // Shown after the form is sent. This is a demo, so it must not claim a booking was made.
    confirmation: {
      heading: "Thanks, your request is ready",
      text: "This is a demo website, so nothing has been sent and no table has been booked. On the live site, this request would go to the restaurant to confirm.",
    },
  },
};

/** Formats a menu price with the configured currency, e.g. 9500 → ₦9,500. */
export function formatPrice(amount: number) {
  return `${siteConfig.menu.currency}${amount.toLocaleString("en-NG")}`;
}

/** WhatsApp click-to-chat link with an optional pre-filled message. */
export function whatsappLink(message = siteConfig.contact.whatsappMessage) {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
