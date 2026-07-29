/**
 * site.ts — the single source of truth for Confused Kitchen's business facts.
 *
 * Address, phone, hours, social links and the online-ordering URL all live
 * here so they are written once and reused everywhere: the header, footer,
 * the "Visit Us" section, and the JSON-LD structured data. Change a phone
 * number or an opening time in this file and it updates across the whole site.
 */

/** Where guests order online for pickup (Clover storefront). */
export const ORDER_ONLINE_URL =
  'https://www.clover.com/online-ordering/confused-kitchen-toronto';

/** Core business identity + contact details. */
export const business = {
  name: 'Confused Kitchen',
  tagline: 'Not Authentic. Just Fusion.',
  established: 2018,
  /** Short blurb reused in the footer and meta descriptions. */
  blurb:
    'Tamil fusion, born and raised in Scarborough. Not authentic. Just fusion. Est. 2018 · 100% Halal.',

  phone: {
    /** Human-readable form for display. */
    display: '(416) 292-3313',
    /** Digits-only form for the tel: link. */
    href: 'tel:4162923313',
  },
  email: 'info@confusedkitchen.ca',

  address: {
    line1: '5005 Steeles Ave E, Unit #107',
    line2: 'Scarborough, ON M1V 5K1',
    /** Deep link that opens the location in Google Maps. */
    mapsUrl:
      'https://maps.google.com/?q=Confused+Kitchen+5005+Steeles+Ave+E+Unit+107+Scarborough+ON',
    /** Embeddable map used in the "Visit Us" section. */
    embedUrl:
      'https://maps.google.com/maps?q=5005%20Steeles%20Ave%20E%20Unit%20107%2C%20Scarborough%2C%20ON%20M1V%205K1&z=15&output=embed',
  },
} as const;

/**
 * Opening hours. `display` drives the human-readable table in the footer and
 * Visit section; `schema` is the machine-readable version for JSON-LD (each
 * entry maps to an OpeningHoursSpecification the search engines understand).
 */
export const hours = {
  display: [
    { days: 'Monday', time: 'Closed', closed: true },
    { days: 'Tuesday - Wednesday', time: '4:00 PM - 9:00 PM' },
    { days: 'Thursday', time: '11:30 AM - 9:00 PM' },
    { days: 'Friday - Saturday', time: '11:30 AM - 10:00 PM' },
    { days: 'Sunday', time: '11:30 AM - 9:00 PM' },
  ],
  /** Compact one-per-line version used in the footer's Hours column. */
  compact: [
    'Mon: Closed',
    'Tue-Wed: 4 PM - 9 PM',
    'Thu: 11:30 AM - 9 PM',
    'Fri-Sat: 11:30 AM - 10 PM',
    'Sun: 11:30 AM - 9 PM',
  ],
  schema: [
    { dayOfWeek: ['Tuesday', 'Wednesday'], opens: '16:00', closes: '21:00' },
    { dayOfWeek: 'Thursday', opens: '11:30', closes: '21:00' },
    { dayOfWeek: ['Friday', 'Saturday'], opens: '11:30', closes: '22:00' },
    { dayOfWeek: 'Sunday', opens: '11:30', closes: '21:00' },
  ],
} as const;

/** Social profiles, in the order they should appear. */
export const socials = {
  instagram: 'https://www.instagram.com/confusedkitchen/',
  tiktok: 'https://www.tiktok.com/@confusedkitchen',
} as const;

/**
 * Primary navigation links, shared by the header and footer.
 * `Visit Us` points at the homepage's #visit anchor so it works from any page.
 */
export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/#visit', label: 'Visit Us' },
] as const;

/**
 * The Confused Kitchen logo. It is currently hosted on Wix's CDN (carried over
 * from the original site); swap this for a local `/logo.png` in `public/` when
 * the asset is available.
 */
export const LOGO_URL =
  'https://static.wixstatic.com/media/01c356_eddbfc054c5c45c1a2ddbfa96e62851d~mv2.png/v1/fill/w_640,h_160,al_c,q_90/ck-logo.png';
