# CM Fashion Planet — Website

The introductory website for **CM Fashion Planet (Fashion Planet Chanda Mama)**, a clothing store in Auraiya, Uttar Pradesh, established in 2014.

Built with **React 18 + Vite 6 + Tailwind CSS 4 + Lucide icons**. Animations are plain CSS plus a small IntersectionObserver hook, so Framer Motion isn't needed. It's a single page, so there's no router; hosts serve `public/404.html` for any unknown URL.

---

## 1. Folder structure

```
cm-fashion-planet/
├── index.html                 ← page title, SEO meta description, structured data
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg            ← "CM" monogram browser icon
│   ├── 404.html               ← branded "page not found" page
│   └── robots.txt
└── src/
    ├── main.jsx               ← app entry
    ├── App.jsx                ← section order
    ├── index.css              ← colours, fonts, buttons, animations
    ├── config/
    │   ├── site.js            ← ★ phone, email, address, map, hours, social, proprietor text
    │   └── images.js          ← ★ every photo used on the site
    ├── data/
    │   └── content.js         ← ★ collections, gallery, "why choose us", menu items
    ├── assets/
    │   ├── logo.jpg           ← your logo
    │   └── images/            ← placeholder photos (replace with your own)
    ├── hooks/useReveal.js     ← fade-in on scroll
    └── components/
        ├── Navbar.jsx  Hero.jsx  About.jsx  Collections.jsx  Gallery.jsx
        ├── WhyChooseUs.jsx  VisitStore.jsx  Proprietor.jsx  Contact.jsx  Footer.jsx
        ├── FloatingActions.jsx  (WhatsApp + back-to-top buttons)
        ├── Photo.jsx            (image with "photo coming soon" fallback)
        ├── SocialLinks.jsx  SectionHeading.jsx  Icons.jsx
```

Most day-to-day edits only touch the three ★ files.

---

## 2. Install and run

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
cd cm-fashion-planet
npm install
npm run dev        # opens at http://localhost:5173
```

Production build: `npm run build` writes the finished site to `dist/`, and `npm run preview` serves that build locally.

---

## 3. Replacing photographs

All photos are wired up in **`src/config/images.js`**.

1. Copy your photo into `src/assets/images/`, for example `proprietor.jpg`.
2. In `images.js`, import it and use it:

```js
import proprietor from '../assets/images/proprietor.jpg'
// ...
proprietor: proprietor,        // was: null
```

| Slot | Where it appears |
|---|---|
| `proprietor` | Meet the Proprietor, Gallery |
| `storeExterior` | About, Visit Our Store, Gallery |
| `aboutStore` | Large photo in About Us |
| `hero` | Full-screen opening image |
| `categories.*` | The six collection cards |
| `gallery.*` | Gallery tiles |

A slot set to `null` shows an elegant black-and-gold "photo coming soon" frame, so nothing ever looks broken.

**Tips:** use JPG photos about 1200–1600 px wide and under 300 KB each. Free tools such as [squoosh.app](https://squoosh.app) compress them without visible loss. Portrait (vertical) photos suit the collection cards and the proprietor frame best.

To add, remove or rename **gallery tiles or collections**, edit the arrays in `src/data/content.js`. Gallery tiles accept `size: 'tall'` or `size: 'wide'`.

---

## 4. Updating address, phone and other details

Everything lives in **`src/config/site.js`**:

```js
phone: { display: '+91 94586 41117', dial: '+919458641117' },
whatsapp: '919458641117',            // '' hides all WhatsApp buttons
email: 'cmfashionplanet@gmail.com',
address: { lines: [...], short: '...', isComplete: true },
hours: [ { days: 'Monday – Saturday', time: '10:00 AM – 9:00 PM' } ],
social: { instagram: 'https://www.instagram.com/chandamamafashionplanet/' },
proprietor: { name: '...', intro: '...', message: '...', vision: '...' },
```

- **Address**: taken from your shop's Google Maps listing, *Chanda Mama (Fashion Planet), near T.D. School, Sardar Bazar, Halwai Khana, Hashmat Nagar, Auraiya, UP 206122*. Please check it.
- **Map**: `embedQuery` controls the embedded map and currently pins your listing exactly. For the most reliable result, open your shop in Google Maps → **Share → Embed a map**, copy the `src="..."` value and paste it into `embedUrl`.
- **Get Directions** opens Google Maps directions to the shop. To use your own share link (`maps.app.goo.gl/...`), paste it into `directionsUrl`.
- **Opening hours**: open all 7 days, 9:00 AM – 8:45 PM. If the store closes on certain days, edit the `hours` array to list days separately. An empty array makes the site ask visitors to call for timings.
- **Instagram**: the full profile URL. To add another network later, add it to `social` here and to the list in `src/components/SocialLinks.jsx`.
- **Proprietor**: the welcome text is a draft. Please rewrite it in your own words and add your name.

Also update the matching details in `index.html` (meta description and the `ld+json` block) if they change. Search engines read those.

---

## 5. About the contact form

The form is **not connected to a server**, and the page says so to visitors. When someone presses *Send Message*, the form checks their details and then opens their own email app with the message already written to cmfashionplanet@gmail.com. They press Send there.

To receive messages directly without the visitor's email app, connect a free form service:

- **Netlify Forms**: add `data-netlify="true"` and `name="contact"` to the `<form>` in `Contact.jsx`, plus a hidden `<input type="hidden" name="form-name" value="contact" />`.
- **Formspree** ([formspree.io](https://formspree.io)): create a form, then `fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', body: new FormData(form) })` inside `submit()`.

After you connect one, update the note under the form.

---

## 6. Deploying online (free)

### Option A — Vercel
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repository.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.
4. Optional: **Settings → Domains** to add a domain such as `cmfashionplanet.in`.

### Option B — Netlify
1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project** → choose your GitHub repository.
2. Build command `npm run build`, publish directory `dist`. Click **Deploy**.
3. Without GitHub: run `npm run build` and drag the `dist` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

Both hosts serve `404.html` automatically for unknown pages.

**After going live:** add the website URL to your Google Business Profile, and search your shop on Google to check the listing.

---

## Photo credits

Placeholder photographs are from [Unsplash](https://unsplash.com) (free to use under the Unsplash License). Replace them with real photos of your store and stock for the most trustworthy result.
