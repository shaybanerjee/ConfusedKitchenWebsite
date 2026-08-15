/**
 * menu.ts — the full Confused Kitchen menu, as typed data.
 *
 * The original design stored this as a plain object inside a client-side
 * component. Here it is strongly typed and separated from presentation, so the
 * Menu page can stay purely about layout while the content lives in one place.
 *
 * There are two menus — `takeout` and `catering` — and the Menu page lets the
 * guest toggle between them. Each menu is a list of categories; each category
 * has a hero image and a list of items.
 *
 * Spice / dietary tags use the same emoji convention as the printed menu:
 *   🔥 = choose your spice level (1–3)   🌿 = vegetarian
 */

/** A single orderable item within a category. */
export interface MenuItem {
  name: string;
  /** Emoji tag string, e.g. "🔥🌿". Empty when the item has no tags. */
  tags: string;
  /** Display price, e.g. "$15" or "+$5". Empty when the category sets one price. */
  price: string;
}

/** A menu section (e.g. "Epic Rolls") with its items and hero image. */
export interface MenuCategory {
  /** Anchor id used for the sticky category nav and deep links (e.g. #rolls). */
  id: string;
  name: string;
  /** Optional price badge shown beside the heading (e.g. "$2.50 each"). */
  price?: string;
  tagline: string;
  /** Category photo, self-hosted in public/img/. */
  image: string;
  /** Alt text for the category photo. */
  alt: string;
  items: MenuItem[];
}

/** The call-to-action shown at the bottom of a menu. */
export interface MenuCta {
  heading: string;
  sub: string;
  primaryLabel: string;
  primaryHref: string;
  /** Secondary button is optional (takeout has none, catering does). */
  secondaryLabel?: string;
  secondaryHref?: string;
}

/** A complete menu: its title, intro copy, categories and closing CTA. */
export interface Menu {
  title: string;
  subtitle: string;
  categories: MenuCategory[];
  cta: MenuCta;
}

import { ORDER_ONLINE_URL, business } from './site';

// ---------------------------------------------------------------------------
// TAKE-OUT MENU
// ---------------------------------------------------------------------------
const takeout: Menu = {
  title: 'Take-Out Menu',
  subtitle: 'Everything is hand-rolled and fried to order.',
  cta: {
    heading: 'Hungry yet?',
    sub: 'Order online for pickup at 5005 Steeles Ave E. Ready fresh, right on time.',
    primaryLabel: 'Order Online',
    primaryHref: ORDER_ONLINE_URL,
  },
  categories: [
    {
      id: 'rolls',
      name: 'Epic Rolls',
      tagline: 'Our claim to fame. Hand-rolled and fried to order.',
      image:
        '/img/menu-rolls.jpg',
      alt: 'Epic rolls, hand-rolled and golden fried',
      items: [
        { name: 'Mac and Cheese', tags: '🌿', price: '$2' },
        { name: 'Mac and Cheese w/ Mutton', tags: '🔥', price: '$2.50' },
        { name: 'Mac and Cheese w/ Cajun Chicken', tags: '', price: '$2.50' },
        { name: 'Classic Mutton', tags: '🔥🔥', price: '$2.50' },
        { name: 'Butter Chicken', tags: '', price: '$2.50' },
        { name: 'Cheeseburger', tags: '', price: '$2.50' },
      ],
    },
    {
      id: 'sauces',
      name: 'CK Sauces',
      tagline: "House-made. Take some home, you'll want them on everything.",
      image:
        '/img/menu-sauces.jpg',
      alt: 'Epic rolls with CK dipping sauces',
      items: [
        { name: 'CK Sauce', tags: '', price: '$1' },
        { name: 'CK Burger Sauce', tags: '', price: '$1' },
        { name: 'CK BBQ Devil', tags: '', price: '$1.50' },
        { name: 'CK Spicy Maple', tags: '', price: '$2' },
        { name: 'CK Scotch Bonnet', tags: '🔥🔥🔥', price: '$2' },
        { name: 'Butter Chicken Sauce', tags: '', price: '$2' },
      ],
    },
    {
      id: 'burgers',
      name: 'Burgers',
      tagline: 'Juicy and finished with house CK burger sauce.',
      image:
        '/img/menu-burger.jpg',
      alt: 'Smash burger stacked with CK sauce',
      items: [
        { name: 'Smash Burger', tags: '', price: '$8' },
        { name: 'Spicy Smash Burger', tags: '🔥', price: '$9' },
        { name: 'Crispy Chicken', tags: '', price: '$9' },
        { name: 'Devil Crispy Chicken', tags: '🔥', price: '$10' },
        { name: 'Beyond Meat', tags: '🌿', price: '$9' },
        { name: 'Devil Paneer', tags: '🌿', price: '$10' },
        { name: 'Spicy Mutton', tags: '🔥', price: '$11' },
      ],
    },
    {
      id: 'kothu',
      name: 'Kothu Roti',
      tagline:
        'Chopped roti on a hot griddle. Items marked * let you choose your spice level 🔥 1-3.',
      image:
        '/img/menu-kothu.jpg',
      alt: 'Kothu roti with raita',
      items: [
        { name: 'Egg', tags: '', price: '$8' },
        { name: 'Classic Chicken*', tags: '', price: '$13' },
        { name: 'Classic Mutton*', tags: '', price: '$15' },
        { name: 'Butter Chicken (w/ leg)', tags: '🔥', price: '$15' },
        { name: 'Boneless Butter Chicken', tags: '', price: '$15' },
        { name: 'Chili Chicken*', tags: '', price: '$15' },
        { name: 'Devil Chicken*', tags: '', price: '$15' },
        { name: 'Chili Shrimp*', tags: '', price: '$16' },
        { name: 'Butter Shrimp', tags: '', price: '$16' },
        { name: 'Butter Beyond Meat', tags: '🌿', price: '$15' },
        { name: 'Chili Beyond Meat*', tags: '🌿', price: '$15' },
        { name: 'Butter Paneer', tags: '🌿', price: '$15' },
        { name: 'Chili Paneer*', tags: '🌿', price: '$15' },
      ],
    },
    {
      id: 'rice',
      name: 'Rice & Rice Dinners',
      tagline: 'Wok-fried rice and white rice dinners, savoury and satisfying.',
      image:
        '/img/menu-rice.jpg',
      alt: 'Wok-fried rice with chili chicken',
      items: [
        { name: 'Egg Fried Rice', tags: '', price: '$8' },
        { name: 'Chicken Fried Rice', tags: '', price: '$13' },
        { name: 'Chili Chicken Fried Rice', tags: '🔥', price: '$15' },
        { name: 'Devil Chicken Fried Rice', tags: '🔥🔥', price: '$15' },
        { name: 'Shrimp Fried Rice', tags: '', price: '$14' },
        { name: 'Butter Shrimp White Rice', tags: '', price: '$16' },
        { name: 'Chili Shrimp Fried Rice', tags: '🔥', price: '$16' },
        { name: 'Devil Shrimp Fried Rice', tags: '🔥🔥', price: '$16' },
        { name: 'Butter Chicken w/ Tandoor Leg White Rice Dinner', tags: '', price: '$15' },
        { name: 'Boneless Butter Chicken White Rice Dinner', tags: '', price: '$15' },
        { name: 'Butter Paneer White Rice', tags: '🌿', price: '$15' },
        { name: 'Chili Paneer Fried Rice', tags: '🌿🔥', price: '$15' },
        { name: 'Butter Beyond Meat White Rice', tags: '🌿', price: '$15' },
        { name: 'Chili Beyond Meat Fried Rice', tags: '🌿🔥', price: '$15' },
        { name: 'Chicken Biryani', tags: '', price: '$15' },
        { name: 'Mutton Biryani', tags: '', price: '$16' },
        { name: 'Tandoori Leg', tags: '', price: '$5' },
      ],
    },
    {
      id: 'curries',
      name: 'Curries & Devil',
      tagline: 'Rich, fiery dishes. The heart of the kitchen.',
      image:
        '/img/menu-devil.jpg',
      alt: 'Devil chicken with peppers and onion',
      items: [
        { name: 'Chicken Curry', tags: '🔥🔥', price: '$7' },
        { name: 'Mutton Curry', tags: '🔥🔥', price: '$9' },
        { name: 'Chili Chicken', tags: '🔥', price: '$12' },
        { name: 'Devil Chicken', tags: '🔥🔥', price: '$12' },
        { name: 'Butter Chicken Curry', tags: '', price: '$9' },
        { name: 'Chili Shrimp', tags: '🔥', price: '$13' },
        { name: 'Devil Shrimp', tags: '🔥', price: '$13' },
        { name: 'Garlic Naan', tags: '', price: '$2' },
      ],
    },
    {
      id: 'fries',
      name: 'Fries',
      tagline: 'Golden and dangerously loadable.',
      image:
        '/img/menu-fries.jpg',
      alt: 'Loaded fries with gravy',
      items: [
        { name: 'Fries', tags: '', price: '$4.50' },
        { name: 'Devil Fries', tags: '🔥', price: '$8' },
        { name: 'Butter Chicken Sauce Fries', tags: '', price: '$8' },
        { name: 'Poutine', tags: '🌿', price: '$8' },
        { name: 'Mutton Poutine', tags: '🔥🔥', price: '$14' },
      ],
    },
    {
      id: 'mac',
      name: 'Mac & Cheese',
      tagline: 'Made in-house, extra creamy and baked to order.',
      image:
        '/img/menu-mac.jpg',
      alt: 'Baked mac and cheese bowl',
      items: [
        { name: 'Baked M/C Bowl', tags: '🌿', price: '$10' },
        { name: 'Baked M/C Mutton Bowl', tags: '🔥', price: '$15' },
        { name: 'Baked M/C Crispy Chicken Bowl', tags: '', price: '$15' },
        { name: 'Baked M/C Spicy Chicken Bowl', tags: '🔥', price: '$15' },
      ],
    },
    {
      id: 'dessert',
      name: 'Dessert Rolls',
      price: '$3.00 each',
      tagline: 'Sweet and indulgent. Save room.',
      image:
        '/img/menu-dessert.jpg',
      alt: 'Dessert rolls with dipping sauce',
      items: [
        { name: 'Blueberry NY Cheesecake', tags: '', price: '' },
        { name: 'Brownie Toffee NY Cheesecake', tags: '', price: '' },
        { name: 'Red Velvet', tags: '', price: '' },
      ],
    },
    {
      id: 'drinks',
      name: 'Drinks',
      tagline: 'Specialty drinks made in-house, plus classics to cool the spice.',
      image:
        '/img/menu-drinks.jpg',
      alt: 'Mango lassi and specialty drinks',
      items: [
        { name: 'Mango Lassi', tags: '', price: '$5' },
        { name: 'Sherbet', tags: '', price: '$6' },
        { name: 'Mango Shake', tags: '', price: '$6' },
        { name: 'Soft Drink', tags: '', price: '$2' },
        { name: 'Coconut Water', tags: '', price: '$3' },
        { name: 'Mango Juice', tags: '', price: '$3' },
        { name: 'Water', tags: '', price: '$1.50' },
      ],
    },
    {
      id: 'pudding',
      name: 'Puddings',
      price: '$6.00 each',
      tagline: 'Made in-house. The sweet finish your meal deserves.',
      image:
        '/img/catering-pudding.jpg',
      alt: 'Individual pudding cups',
      items: [
        { name: 'Banana Pudding', tags: '', price: '' },
        { name: 'Mango Pudding', tags: '', price: '' },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// CATERING MENU
// ---------------------------------------------------------------------------
const catering: Menu = {
  title: 'Catering Menu',
  subtitle: `Full trays, made fresh for your event. Call ${business.phone.display} to book your date.`,
  cta: {
    heading: 'Planning an event?',
    sub: 'Call or email to lock in your date. Trays are made fresh the day of your event.',
    primaryLabel: 'Call to Book',
    primaryHref: business.phone.href,
    secondaryLabel: 'Email Us',
    secondaryHref: `mailto:${business.email}`,
  },
  categories: [
    {
      id: 'c-kothu',
      name: 'Kothu Roti',
      tagline:
        'Full trays off the griddle. Items marked * let you choose your spice level 🔥 1-3.',
      image:
        '/img/catering-kothu.jpg',
      alt: 'Catering tray of kothu roti',
      items: [
        { name: 'Egg', tags: '', price: '$40' },
        { name: 'Classic Mutton*', tags: '', price: '$70' },
        { name: 'Classic Chicken*', tags: '', price: '$65' },
        { name: 'Butter Chicken (w/ leg)', tags: '🔥', price: '$75' },
        { name: 'Boneless Butter Chicken', tags: '', price: '$75' },
        { name: 'Chili Chicken*', tags: '', price: '$75' },
        { name: 'Devil Chicken*', tags: '', price: '$75' },
        { name: 'Chili Shrimp*', tags: '', price: '$75' },
        { name: 'Butter Shrimp', tags: '', price: '$80' },
        { name: 'Butter Beyond Meat', tags: '🌿', price: '$75' },
        { name: 'Chili Beyond Meat*', tags: '🌿', price: '$75' },
        { name: 'Butter Paneer', tags: '🌿', price: '$75' },
        { name: 'Chili Paneer*', tags: '🌿', price: '$75' },
      ],
    },
    {
      id: 'c-rice',
      name: 'Rice & Biryani',
      tagline: 'Wok-fried rice, biryani and white rice dinners by the tray.',
      image:
        '/img/catering-rice.jpg',
      alt: 'Catering tray of biryani with raita',
      items: [
        { name: 'Egg Fried Rice', tags: '', price: '$45' },
        { name: 'Chicken Fried Rice', tags: '', price: '$65' },
        { name: 'Chili Chicken Fried Rice', tags: '🔥', price: '$70' },
        { name: 'Devil Chicken Fried Rice', tags: '🔥🔥', price: '$70' },
        { name: 'Shrimp Fried Rice', tags: '', price: '$70' },
        { name: 'Chili Shrimp Fried Rice', tags: '🔥', price: '$75' },
        { name: 'Devil Shrimp Fried Rice', tags: '🔥🔥', price: '$75' },
        { name: 'Butter Chicken w/ Leg White Rice Dinner', tags: '🔥', price: '$70' },
        { name: 'Boneless Butter Chicken White Rice Dinner', tags: '', price: '$70' },
        { name: 'Chicken Biryani', tags: '🔥', price: '$70' },
        { name: 'Mutton Biryani', tags: '🔥', price: '$75' },
        { name: 'Chili Paneer White Rice', tags: '🌿🔥', price: '$70' },
        { name: 'Butter Paneer White Rice', tags: '🌿', price: '$70' },
        { name: 'Chili Beyond Meat White Rice', tags: '🌿🔥', price: '$70' },
        { name: 'Butter Beyond Meat White Rice', tags: '🌿', price: '$70' },
      ],
    },
    {
      id: 'c-sliders',
      name: 'Sliders & Sides',
      tagline: 'Crowd-pleasers, built to share.',
      image:
        '/img/catering-sliders.jpg',
      alt: 'Catering sliders platter',
      items: [
        { name: '20 Sliders - Beef, Chicken or Beyond Meat', tags: '', price: '$80' },
        { name: 'Additional Sliders', tags: '', price: '+$4 each' },
        { name: 'Mutton Poutine', tags: '', price: '$60' },
        { name: 'Mac N Cheese', tags: '', price: '$45' },
        { name: 'Mac N Cheese w/ Mutton', tags: '', price: '$65' },
        { name: 'Mac N Cheese w/ Chicken', tags: '', price: '$65' },
      ],
    },
    {
      id: 'c-curries',
      name: 'Curries & Devil',
      tagline: 'Rich, fiery trays. The heart of the kitchen, scaled up.',
      image:
        '/img/catering-devil.jpg',
      alt: 'Catering tray of devil chicken',
      items: [
        { name: 'Chili Chicken', tags: '🔥', price: '$65' },
        { name: 'Devil Chicken', tags: '🔥🔥', price: '$65' },
        { name: 'Chicken Curry', tags: '🔥🔥', price: '$45' },
        { name: 'Mutton Curry', tags: '🔥🔥', price: '$60' },
        { name: 'Butter Chicken Curry', tags: '', price: '$60' },
        { name: 'Chili Shrimp', tags: '🔥', price: '$70' },
        { name: 'Devil Shrimp', tags: '🔥', price: '$70' },
      ],
    },
    {
      id: 'c-rolls',
      name: 'Epic Rolls',
      tagline: "For large orders, contact us and we'll roll for your whole crowd.",
      image:
        '/img/catering-rolls.jpg',
      alt: 'Platter of epic rolls for catering',
      items: [
        { name: 'Classic Mutton', tags: '🔥🔥', price: '' },
        { name: 'Mac and Cheese', tags: '🌿', price: '' },
        { name: 'Mac and Cheese w/ Mutton', tags: '🔥', price: '' },
        { name: 'Mac and Cheese w/ Cajun Chicken', tags: '', price: '' },
        { name: 'Butter Chicken', tags: '', price: '' },
        { name: 'Cheeseburger', tags: '', price: '' },
      ],
    },
    {
      id: 'c-pudding',
      name: 'Puddings',
      price: '$3.50 each · minimum 20',
      tagline: 'Individual cups, the sweet finish your event deserves.',
      image:
        '/img/catering-pudding.jpg',
      alt: 'Individual dessert cups',
      items: [
        { name: 'Banana Pudding', tags: '', price: '' },
        { name: 'Mango Pudding', tags: '', price: '' },
      ],
    },
  ],
};

/** Both menus, keyed by mode. The Menu page toggles between these two. */
export const menus = { takeout, catering } as const;
export type MenuMode = keyof typeof menus;
