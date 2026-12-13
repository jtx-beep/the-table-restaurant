# THE TABLE: restaurant demo website

A one-page demo website for a fictional Lagos restaurant, built with Next.js, React, TypeScript, Tailwind CSS and Lucide icons. No database, logins or paid services.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. To view on a phone on the same Wi-Fi, run `npm run dev -- -H 0.0.0.0` and open `http://<this computer's IP>:3000`.

Production build:

```bash
npm run build
npm start
```

## Customise it

All business details are in **`src/data/siteConfig.ts`**. See **`CLIENT-DETAILS-GUIDE.md`** for a field-by-field walkthrough.

## Structure

```
src/data/siteConfig.ts      every name, price, photo, colour and setting
src/app/page.tsx            section order
src/app/layout.tsx          fonts, brand colours, page title, demo label
src/app/globals.css         design tokens and animations
src/components/             Header, Hero, About, MenuSection, Offers,
                            Gallery, Reservations, Contact, Footer, DemoLabel
public/images/              photos
```

## Deploy

Push to GitHub and import the repository on vercel.com (free Hobby plan). No environment variables are needed.
