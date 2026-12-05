/**
 * ─────────────────────────────────────────────────────────────
 *  THE LAVISH RESTAURANT — single source of truth for site content
 * ─────────────────────────────────────────────────────────────
 *  VERIFIED (from the restaurant's Google Business listing, Nov 2026):
 *    name, address, phone, hours (24h), rating 4.9 / 978 reviews,
 *    amenities: happy-hour food, private dining room, vegan options.
 *
 *  MENU: real dishes and prices from the Zomato listing (see menu.js).
 *
 *  PLACEHOLDER — replace before launch (marked `TODO`):
 *    photos, social links, review quotes,
 *    and the WhatsApp number (confirm the phone number is on WhatsApp).
 *
 *  Edit this file only — every section of the site reads from it.
 */

/** Responsive srcset for an Unsplash URL (keeps every other parameter). */
export const srcSetFor = (url, widths = [480, 800, 1200, 1600]) =>
  url.includes('images.unsplash.com')
    ? widths.map((w) => `${url.replace(/w=\d+/, `w=${w}`)} ${w}w`).join(', ')
    : undefined

const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`

export const restaurant = {
  name: 'The Lavish',
  fullName: 'The Lavish Restaurant',
  city: 'Karimnagar',
  tagline: 'An evening that never has to end.',
  phoneDisplay: '088219 55955',
  phoneHref: 'tel:+918821955955',
  // TODO: confirm this number is registered on WhatsApp.
  whatsapp: '918821955955',
  address: {
    line1: '7 Hills Rd, line, Jyothinagar',
    line2: 'Karimnagar, Telangana 505001',
  },
  hours: 'Open 24 hours · All 7 days',
  rating: 4.9,
  reviewCount: 978,
  amenities: [
    { key: 'hours', label: 'Open 24 hours', note: 'Breakfast, lunch, dinner — or 3 a.m.' },
    { key: 'private', label: 'Private dining room', note: 'For family occasions and quiet business dinners' },
    { key: 'happy', label: 'Happy-hour food', note: 'Ask our team about the current happy-hour plates' },
    { key: 'vegan', label: 'Vegan options', note: 'Plant-based dishes on request' },
  ],
  maps: {
    embed:
      'https://www.google.com/maps?q=The+Lavish+Restaurant,+7+Hills+Rd,+Jyothinagar,+Karimnagar,+Telangana+505001&output=embed',
    listing:
      'https://www.google.com/maps/search/?api=1&query=The+Lavish+Restaurant+Jyothinagar+Karimnagar',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=The+Lavish+Restaurant+Jyothinagar+Karimnagar',
  },
  // TODO: add real profile URLs. Empty strings are hidden automatically.
  social: { instagram: '', facebook: '', youtube: '' },
}

/* ── Photography ─────────────────────────────────────────────
 * TODO: replace with the restaurant's own photos (drop files into
 * /public/images and use '/images/your-file.jpg'). Stock images are
 * used only as high-quality stand-ins in the restaurant's cuisine style.
 */
export const photos = {
  hero: img('photo-1585937421612-70a008356fbe', 1600),
  storySpice: img('photo-1596040033229-a9821ebd058d', 1400),
  storyFire: img('photo-1599487488170-d11ec9c172f0', 1400),
  storyDum: img('photo-1563379091339-03b21ab4a4f8', 1400),
  storyTable: img('photo-1625398407796-82650a8c135f', 1400),
  interior1: img('photo-1517248135467-4c7edcad34c4', 1400),
  interior2: img('photo-1552566626-52f8b828add9', 1400),
  interior3: img('photo-1550966871-3ed3cdb5ed0c', 1400),
  spread: img('photo-1546833999-b9f581a1996d', 1400),
  cta: img('photo-1414235077428-338989a2e8c0', 1600),
}

/* ── Menu ────────────────────────────────────────────────────
 * The full real menu (140 dishes, from Zomato) lives in ./menu.js.
 */
export { menuGroups, menuCount } from './menu'

/* ── "From our kitchen" cards — real dishes and prices from the menu.
 * Photos are stock stand-ins (TODO: replace with the restaurant's own).
 * No "signature" badges until the restaurant confirms its signatures. */
export const highlights = [
  { name: 'Chicken Biryani', price: 160, veg: false,
    desc: 'Fragrant basmati and tender chicken, cooked together the Hyderabadi way.',
    image: img('photo-1631515243349-e0cb75fb8d3a', 1200) },
  { name: 'Chicken Tikka', price: 299, veg: false,
    desc: 'Marinated chicken, charred in the tandoor.',
    image: img('photo-1599487488170-d11ec9c172f0', 900) },
  { name: 'Paneer Tikka', price: 215, veg: true,
    desc: 'Cottage cheese in a spiced marinade, grilled on skewers.',
    image: img('photo-1567188040759-fb8a883dc6d8', 900) },
  { name: 'Chicken Butter Masala', price: 419, veg: false,
    desc: 'Chicken in a rich, buttery tomato gravy. Best with garlic naan.',
    image: img('photo-1603894584373-5ac82b2ae398', 1200) },
]

/* ── Reviews ─────────────────────────────────────────────────
 * TODO: paste real Google reviews here (with permission). The quote
 * carousel stays hidden while this list is empty — no invented reviews.
 * Example: { author: 'Name', text: '…', rating: 5, when: '2 weeks ago' }
 */
export const reviews = []

/* ── Gallery ── TODO: swap for the restaurant's own photos. */
export const gallery = [
  { src: photos.interior1, alt: 'Warmly lit dining room', tall: true },
  { src: img('photo-1631515243349-e0cb75fb8d3a', 1000), alt: 'Chicken biryani' },
  { src: img('photo-1599487488170-d11ec9c172f0', 1000), alt: 'Kebabs over the coals' },
  { src: photos.interior2, alt: 'Dining tables set for the evening', tall: true },
  { src: img('photo-1645177628172-a94c1f96e6db', 1000), alt: 'Poori with curries' },
  { src: img('photo-1596040033229-a9821ebd058d', 1000), alt: 'Whole spices' },
  { src: photos.interior3, alt: 'Daylight dining room', tall: true },
  { src: img('photo-1567188040759-fb8a883dc6d8', 1000), alt: 'Paneer tikka' },
]
