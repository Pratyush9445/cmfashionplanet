/**
 * ─────────────────────────────────────────────────────────────
 *  CM FASHION PLANET — SITE SETTINGS
 *  Edit this one file to update contact details, address,
 *  opening hours, social links and the proprietor's text.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'CM Fashion Planet',
  fullName: 'Fashion Planet Chanda Mama',
  established: 2014,
  tagline: 'Style That Defines You.',
  hinglishTagline: 'Ek Number Kapda', // shown under the hero headline and in the footer

  // ── Contact ────────────────────────────────────────────────
  email: 'cmfashionplanet@gmail.com',
  phone: {
    display: '+91 94586 41117', // how the number is shown
    dial: '+919458641117', // used for click-to-call (tel:)
  },
  // WhatsApp number in international format, digits only.
  // Set to '' (empty) to hide every WhatsApp button on the site.
  whatsapp: '919458641117',
  whatsappMessage: 'Hello CM Fashion Planet! I would like to know more about your collection.',

  // ── Address ────────────────────────────────────────────────
  // Replace `lines` with your complete street address.
  // While `isComplete` is false, the site shows a "full address coming soon" note.
  // Taken from the store's Google Maps listing ("Chanda Mama (Fashion Planet)").
  address: {
    lines: ['Near T.D. School, Sardar Bazar', 'Halwai Khana, Hashmat Nagar', 'Auraiya, Uttar Pradesh 206122'],
    short: 'Sardar Bazar, Auraiya, UP 206122',
    isComplete: true,
  },

  // ── Google Maps ────────────────────────────────────────────
  // directionsUrl: the link opened by every "Get Directions" button.
  //   Best: open your shop on Google Maps → Share → Copy link (maps.app.goo.gl/...)
  // embedQuery: what the embedded map searches for. Best: your full address,
  //   or replace `embedUrl` with the src from Google Maps → Share → Embed a map.
  map: {
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=' +
      encodeURIComponent('Chanda Mama (Fashion Planet), FG76+PPV, Sardar Bazar, Auraiya, Uttar Pradesh 206122'),
    // The original Google link you shared (kept for reference)
    originalLink:
      'https://www.google.com/search?q=chanda+maam+auraiya+map',
    embedQuery: 'Chanda Mama(Fashion Planet), Auraiya',
    embedUrl: '', // optional: paste the <iframe src="..."> value here to override embedQuery
  },

  // ── Opening hours ──────────────────────────────────────────
  // Leave the array empty until timings are confirmed — the site then asks
  // visitors to call for today's timings. Example once confirmed:
  //   hours: [
  //     { days: 'Monday – Saturday', time: '10:00 AM – 9:00 PM' },
  //     { days: 'Sunday', time: '11:00 AM – 8:00 PM' },
  //   ],
  // If the store closes on a particular day, change 'Open all 7 days' to the open days (e.g. 'Monday – Saturday')
  // and add a row such as { days: 'Sunday', time: 'Closed' }.
  hours: [{ days: 'Open all 7 days', time: '9:00 AM – 8:45 PM' }],

  // ── Social media ───────────────────────────────────────────
  // Paste the full profile URL. Empty '' = shown as "coming soon" (not clickable).
  social: {
    instagram: 'https://www.instagram.com/chandamamafashionplanet/',
  },

  // ── Proprietor (Meet the Proprietor section) ───────────────
  // These are draft words — please edit them so they sound like you.
  proprietor: {
    name: 'Gaurav Porwal', // leave '' to show "A personal welcome"
    title: 'Proprietor',
    intro:
      'CM Fashion Planet began in 2014 with a simple idea: the people of Auraiya deserve clothing that looks good, feels good and is fairly priced, without travelling to a big city to find it.',
    message:
      'Every piece on our shelves is chosen by hand. When you walk in, you are not just a customer, you are a guest. Take your time, try things on, ask us anything. Our job is to help you leave looking and feeling your best.',
    vision:
      'Our vision is to be the most trusted family clothing store in the region, known for honest prices, quality fabric and the kind of personal attention that brings people back season after season.',
  },
}

// Helpers derived from the settings above (no need to edit)
export const links = {
  mail: `mailto:${site.email}`,
  tel: `tel:${site.phone.dial}`,
  whatsapp: site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`
    : '',
  mapEmbed:
    site.map.embedUrl ||
    `https://www.google.com/maps?q=${encodeURIComponent(site.map.embedQuery)}&output=embed`,
  directions: site.map.directionsUrl,
}
