/**
 * Section content: collections, gallery and "why choose us".
 * Add, remove or reorder items freely — the layouts adapt automatically.
 */
import { images } from '../config/images'
import { site } from '../config/site'

// No specific products or prices — categories only. Edit to match your stock.
export const collections = [
  {
    id: 'men',
    name: "Men's Fashion",
    description: 'Shirts, trousers, denim and smart occasion wear, cut for a sharp everyday fit.',
    image: images.categories.men,
  },
  {
    id: 'women',
    name: "Women's Fashion",
    description: 'Contemporary tops, dresses and co-ord sets chosen for comfort and confidence.',
    image: images.categories.women,
  },
  {
    id: 'kids',
    name: "Kids' Wear",
    description: 'Soft, durable clothing for little ones, from playtime basics to festive outfits.',
    image: images.categories.kids,
  },
  {
    id: 'traditional',
    name: 'Traditional Wear',
    description: 'Sarees, suits and ethnic sets for weddings, festivals and family celebrations.',
    image: images.categories.traditional,
  },
  {
    id: 'casual',
    name: 'Casual Wear',
    description: 'T-shirts, polos and relaxed essentials that work from morning to evening.',
    image: images.categories.casual,
  },
  {
    id: 'trends',
    name: 'Latest Trends',
    description: 'New arrivals refreshed every season, so your wardrobe never falls behind.',
    image: images.categories.trends,
  },
]

// `src: null` renders a branded "photo coming soon" tile.
// `size`: 'tall' | 'wide' | undefined (normal) — controls the mosaic layout.
// `focus: 'top'` keeps faces in frame when the tile crops the photo.
export const gallery = [
  { src: images.storeExterior, alt: 'CM Fashion Planet store front', caption: 'Our Store Front', size: 'wide', placeholder: 'Store exterior photo' },
  { src: images.gallery.storeInterior, alt: 'Clothing displayed on shelves and rails inside a store', caption: 'Inside the Store', size: 'tall' },
  { src: images.gallery.ethnic, alt: 'Woman in a white embroidered traditional outfit', caption: 'Traditional Collection' },
  { src: images.gallery.display, alt: 'Shirts arranged on wooden hangers', caption: 'Display Arrangements' },
  { src: images.gallery.menswear, alt: 'Menswear essentials with leather shoes', caption: "Men's Essentials", size: 'tall' },
  { src: images.gallery.shopWindow, alt: 'Neutral-toned garments hanging behind a shop window', caption: 'Seasonal Picks' },
  { src: images.proprietor, alt: `${site.proprietor.name}, proprietor of CM Fashion Planet`, caption: site.proprietor.name, placeholder: `${site.proprietor.name} — photo`, size: 'tall', focus: 'top' },
  { src: images.gallery.kidswear, alt: 'Two children smiling outdoors', caption: "Kids' Collection", size: 'wide' },
  { src: images.gallery.browsing, alt: 'Customer browsing clothes on a rail', caption: 'Browse at Leisure' },
  { src: images.gallery.rack, alt: 'Light garments on a minimal clothing rail', caption: 'Everyday Basics', size: 'wide' },
]

export const features = [
  {
    icon: 'Gem',
    title: 'Quality & Style',
    text: 'Fabrics that last and designs that flatter. Every piece is checked before it reaches our shelves.',
  },
  {
    icon: 'Shirt',
    title: 'Wide Variety',
    text: 'Men, women, kids, traditional and casual — the whole family can shop under one roof.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Customer-First Service',
    text: 'Honest advice, help with sizes and a team that remembers what you like.',
  },
  {
    icon: 'BadgeIndianRupee',
    title: 'Affordable Fashion',
    text: 'Fair, transparent pricing so looking good never has to stretch your budget.',
  },
  {
    icon: 'Store',
    title: 'A Welcoming Store',
    text: 'A clean, comfortable space where you can browse at your own pace and try before you buy.',
  },
]

export const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#collections', label: 'Collections' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit Our Store' },
  { href: '#contact', label: 'Contact Us' },
]
