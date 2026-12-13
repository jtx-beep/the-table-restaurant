# Client details guide: THE TABLE

This website is a demo. Everything a restaurant owner would want changed (name, contact details, menu, prices, offers, photos, colours) lives in **one file**:

```
src/data/siteConfig.ts
```

Open it in any code editor (VS Code is free). Search for **`REPLACE WITH CLIENT DETAILS`** to find every value that must change before the site goes live. Save the file and the site updates; with `npm run dev` running, the browser refreshes by itself.

You never need to edit the component files for a normal hand-over.

---

## Checklist before going live

- [ ] Restaurant name, descriptor, description and city (`restaurant`)
- [ ] Address, Google Maps link, phone, WhatsApp number, email, opening hours (`contact`)
- [ ] Social media links (`social`)
- [ ] Menu dishes, descriptions and **real prices** (`menu.items`), then remove the placeholder note (`menu.note`)
- [ ] Real offers, or remove them (`offers.items`), and change `offers.sampleLabel`
- [ ] The restaurant's own photos (`/public/images`, then `hero.plates`, `about.images`, `gallery.items`)
- [ ] Reservation times and closed days (`reservations.timeSlots`, `reservations.closedWeekdays`)
- [ ] Logo, if the client has one (`branding.logo.imagePath`)
- [ ] Brand colours, if needed (`branding.colors`)
- [ ] Turn off the demo label: `demo.showLabel: false`
- [ ] Let search engines in: `seo.hideFromSearchEngines: false`
- [ ] Connect the reservation form to a real service (see the last section below)

---

## Section by section

### `restaurant`
| Field | What it does |
|---|---|
| `name` | Shown in the logo, footer, page title and WhatsApp messages. |
| `descriptor` | Small line under the logo, e.g. "Lagos kitchen". |
| `description` | One or two sentences in the footer. |
| `city` | Used in copy where the location is mentioned. |

### `seo`
`title` and `description` appear in the browser tab and in Google results. Keep `hideFromSearchEngines: true` while the site is a demo.

### `demo`
`showLabel: false` removes the small "Demo website" button in the bottom-right corner and the demo line in the footer.

### `branding`
- `colors` are six hex colours used across the whole site. Change `accent` to recolour every button, link and highlight at once. Keep `text` dark and `background` light so text stays readable.
- `logo.imagePath`: put the client's logo file in `public/images/` (PNG or SVG, ideally with a transparent background, about 3:1 wide) and write its path, e.g. `"/images/client-logo.svg"`. Leave it as `""` to keep the built-in THE TABLE mark.

### `contact`
| Field | Format |
|---|---|
| `addressLines` | One string per line on the page. |
| `mapsUrl` | In Google Maps, find the restaurant, press **Share**, **Copy link**, paste it here. |
| `phoneDisplay` | How the number reads on screen: `"+234 803 123 4567"`. |
| `phoneLink` | Same number for tap-to-call, no spaces: `"+2348031234567"`. |
| `whatsappNumber` | International format, digits only, **no +**: `"2348031234567"`. |
| `whatsappMessage` | The text that appears when someone taps "Chat on WhatsApp". |
| `hours` | One row per line in the opening-hours table. Write `"Closed"` for closed days. |

### `social`
One line per platform. Supported icons: `instagram`, `facebook`, `tiktok`, `x`. Delete a line to hide that icon.

### `nav`
The links in the header and footer. Each `href` points to a section: `#about`, `#menu`, `#offers`, `#gallery`, `#reservations`, `#contact`.

### `hero`
The first screen. `headline` has two lines: the second is shown in italic in the accent colour. `plates` are the three round photos on the dark tabletop; **square photos taken from directly above** look best.

### `about`
`intro` is the large opening sentence, `story` is a list of paragraphs, `atmosphere` describes the room with three short `facts`. `images` takes two photos: a tall one first, then a landscape one.

### `menu`
- `currency` is the sign before every price (₦ by default).
- `categories` are the filter buttons. The `id` values must match the `category` of each dish.
- Each dish in `items`:

```ts
{
  category: "mains",            // starters | mains | desserts | drinks
  name: "Smoky party jollof",
  description: "Firewood-style jollof rice, grilled chicken and fried plantain.",
  price: 9500,                  // number only: no ₦, no commas
  image: "/images/jollof.jpg",  // optional
  tags: ["House favourite"],    // optional
},
```

Dishes without an `image` show a small initial instead, so photos are optional.

### `offers`
Each offer has a `title`, `description`, `price` (free text, e.g. `"₦12,000"` or `"50% off starters"`), `when` and `image`. Every card shows `sampleLabel`; change it (or set it to the offer's end date) once the offers are real.

### `gallery`
Add, remove or reorder photos. `wide: true` makes a photo span two columns. Keep an even number of grid cells (a wide photo counts as two) so the last row fills up.

### `reservations`
| Field | What it does |
|---|---|
| `maxGuests` | Largest party in the form; larger groups are asked to call. |
| `timeSlots` | Times in the dropdown. |
| `closedWeekdays` | Days the form refuses: 0 = Sunday, 1 = Monday … 6 = Saturday. |
| `confirmation` | Message shown after the form is sent. |

---

## Photos

- Put new photos in `public/images/` and refer to them as `/images/file-name.jpg`.
- JPEG, about 1600px wide for wide photos and 1000px for tall ones, keeps the site fast.
- Write a short `alt` description for every photo (what's in it), for screen readers and Google.

### Sample photo credits (demo only)
Fourteen of the demo photos are from Unsplash, used under the free Unsplash License: lava cake by American Heritage Chocolate, zobo-style drink by Eiliv Aceron, mango lassi by Julia Zyablova, evening dining room by Yimeng Zhao, friends sharing plates by Queensland, Australia, candlelit dinner by Romain Gal, beef skewers by Dennis Zhang, wonton soup by Kuali Nenek, fried plantain by Griffin Wooldridge, spring rolls by Budi Puspa Wijaya, puff-puff by Keesha's Kitchen, mango sticky rice by Markus Winkler, red drink with orange by Riccardo Andolfo, iced tea by Mae Mu. The other photos came from the project's reference folder. **Replace all of them with the restaurant's own photos before launch.**

---

## The reservation form

The form is a front-end demo: it checks the details and shows a confirmation, but **nothing is sent or saved** and the confirmation says so. It also offers a "Send these details on WhatsApp" button, which opens WhatsApp with the request filled in, to the number in `contact.whatsappNumber`.

To take real bookings later, connect it to a form or booking service of the client's choice (for example a form-to-email service, or the restaurant's booking platform) inside `src/components/Reservations.tsx`, in the `onSubmit` function, and update `reservations.confirmation` to match.
