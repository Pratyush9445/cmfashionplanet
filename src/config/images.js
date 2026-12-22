/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE PHOTOGRAPHS IN ONE PLACE
 *  To use your own photo: copy it into src/assets/images/ and
 *  change the matching import below. Setting a value to `null`
 *  shows an elegant "photo coming soon" frame instead.
 * ─────────────────────────────────────────────────────────────
 */
import logo from '../assets/logo.jpg'

// Placeholder fashion photography (Unsplash) — replace with your own
import hero from '../assets/images/hero.jpg'
import men from '../assets/images/men.jpg'
import women from '../assets/images/women.jpg'
import kids from '../assets/images/kids-alt.jpg'
import traditional from '../assets/images/traditional.jpg'
import casual from '../assets/images/casual.jpg'
import trends from '../assets/images/women-alt.jpg'
import storeInterior from '../assets/images/store-interior.jpg'
import display from '../assets/images/display.jpg'
import rack from '../assets/images/rack.jpg'
import shopWindow from '../assets/images/fashion.jpg'
import browsing from '../assets/images/store-2.jpg'
import ethnic from '../assets/images/traditional-alt.jpg'
import menswear from '../assets/images/men-alt.jpg'
import kidswear from '../assets/images/kids.jpg'

// Real photos of the store and team
import proprietor from '../assets/images/proprietor.jpg'

export const images = {
  logo,
  hero,
  categories: { men, women, kids, traditional, casual, trends },
  gallery: { storeInterior, display, rack, shopWindow, browsing, ethnic, menswear, kidswear },

  // ── Your real photos go here (currently null = "coming soon" frame) ──
  // Example: import proprietor from '../assets/images/proprietor.jpg'
  //          then set  proprietor: proprietor,
  proprietor,
  storeExterior: null,
  // Shown in the About section; replace with a photo of your own interior
  aboutStore: storeInterior,
}
