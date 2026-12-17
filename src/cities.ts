import type { Lang } from './save';

// The pizza cities: each one has its own toppings, drink, pizzeria colors and background.

export type ToppingShape = 'disc' | 'leaf' | 'chunk' | 'dot';
export interface Topping { shape: ToppingShape; color: number }

export interface City {
  id: string;
  name: Record<Lang, string>;
  flag: string;
  bg: string;
  dish: string;            // emoji in the order bubble
  drink: string;           // emoji in the order bubble
  toppings: [Topping, Topping];
  sauces: [number, number];               // chip colors of topping A and B in the order bubble
  sauceColor: number;                     // pizza sauce
  drinkColor: number;
  cart: { body: number; trim: number; awning: [number, number]; machine: number };
  sky: number;             // fog / clear color
}

const chips = (a: Topping, b: Topping): [number, number] => [a.color, b.color];

const NAP_T: [Topping, Topping] = [{ shape: 'leaf', color: 0x3f9a3a }, { shape: 'dot', color: 0x26201c }];
const NYC_T: [Topping, Topping] = [{ shape: 'disc', color: 0xc0392b }, { shape: 'chunk', color: 0xd8c3a0 }];
const TYO_T: [Topping, Topping] = [{ shape: 'dot', color: 0xf5c518 }, { shape: 'chunk', color: 0x8a4a22 }];
const IST_T: [Topping, Topping] = [{ shape: 'disc', color: 0x8e2a1e }, { shape: 'leaf', color: 0x6cb33a }];
const BOM_T: [Topping, Topping] = [{ shape: 'chunk', color: 0xf3ead8 }, { shape: 'leaf', color: 0xc8281e }];
const RIO_T: [Topping, Topping] = [{ shape: 'chunk', color: 0xf0b8b0 }, { shape: 'dot', color: 0x3a3a2a }];
const MRK_T: [Topping, Topping] = [{ shape: 'disc', color: 0xa8481e }, { shape: 'dot', color: 0x3a7a2a }];
const SEL_T: [Topping, Topping] = [{ shape: 'chunk', color: 0xc8602a }, { shape: 'leaf', color: 0x6cb33a }];
const CAI_T: [Topping, Topping] = [{ shape: 'dot', color: 0x2a2a1a }, { shape: 'chunk', color: 0xf3ead8 }];
const LIM_T: [Topping, Topping] = [{ shape: 'chunk', color: 0xe8a020 }, { shape: 'disc', color: 0xc8202a }];
const SYD_T: [Topping, Topping] = [{ shape: 'disc', color: 0x8a4a2a }, { shape: 'chunk', color: 0xf5c518 }];

export const CITIES: City[] = [
  {
    id: 'nap', flag: '🇮🇹', bg: 'img/nap.jpg', dish: '🍕', drink: '🥤',
    name: { en: 'Naples', fr: 'Naples', es: 'Nápoles', ar: 'نابولي' },
    toppings: NAP_T, sauces: chips(...NAP_T), sauceColor: 0xc8281e, drinkColor: 0xf2d24a,
    cart: { body: 0x2e8b3a, trim: 0xd8c08a, awning: [0x2e8b3a, 0xffffff], machine: 0xc8281e }, sky: 0xf4a46a,
  },
  {
    id: 'nyc', flag: '🗽', bg: 'img/nyc.jpg', dish: '🍕', drink: '🥤',
    name: { en: 'New York', fr: 'New York', es: 'Nueva York', ar: 'نيويورك' },
    toppings: NYC_T, sauces: chips(...NYC_T), sauceColor: 0xd23a22, drinkColor: 0x5a2a10,
    cart: { body: 0xd6342c, trim: 0xc8ccd2, awning: [0xd6342c, 0xffffff], machine: 0x1e63c9 }, sky: 0xf4a46a,
  },
  {
    id: 'tyo', flag: '🏮', bg: 'img/tyo.jpg', dish: '🍕', drink: '🍵',
    name: { en: 'Tokyo', fr: 'Tokyo', es: 'Tokio', ar: 'طوكيو' },
    toppings: TYO_T, sauces: chips(...TYO_T), sauceColor: 0xd8502a, drinkColor: 0x7aa83a,
    cart: { body: 0x2a2a3a, trim: 0xc89a5a, awning: [0x2a3a6a, 0xf4ecdc], machine: 0xc8302a }, sky: 0x8a7ab8,
  },
  {
    id: 'ist', flag: '🕌', bg: 'img/ist.jpg', dish: '🍕', drink: '🥛',
    name: { en: 'Istanbul', fr: 'Istanbul', es: 'Estambul', ar: 'إسطنبول' },
    toppings: IST_T, sauces: chips(...IST_T), sauceColor: 0xc83a22, drinkColor: 0xfafaf2,
    cart: { body: 0x1e5aa8, trim: 0xe8c04a, awning: [0xc8202a, 0xffffff], machine: 0x2a8a5a }, sky: 0xf2a070,
  },
  {
    id: 'bom', flag: '🛺', bg: 'img/bom.jpg', dish: '🍕', drink: '🥭',
    name: { en: 'Mumbai', fr: 'Mumbai', es: 'Bombay', ar: 'مومباي' },
    toppings: BOM_T, sauces: chips(...BOM_T), sauceColor: 0xe0602a, drinkColor: 0xf6a22a,
    cart: { body: 0xe8a020, trim: 0x2a8a6a, awning: [0xe8447a, 0xf6d23a], machine: 0x1fa58a }, sky: 0xf6b980,
  },
  {
    id: 'rio', flag: '🏝️', bg: 'img/rio.jpg', dish: '🍕', drink: '🧃',
    name: { en: 'Rio de Janeiro', fr: 'Rio de Janeiro', es: 'Río de Janeiro', ar: 'ريو دي جانيرو' },
    toppings: RIO_T, sauces: chips(...RIO_T), sauceColor: 0xc8281e, drinkColor: 0x9ad03a,
    cart: { body: 0x1fa58a, trim: 0xf2b134, awning: [0x22a04a, 0xf7d23a], machine: 0x1e63c9 }, sky: 0x7ac8e8,
  },
  {
    id: 'mrk', flag: '🕌', bg: 'img/mrk.jpg', dish: '🍕', drink: '🍵',
    name: { en: 'Marrakech', fr: 'Marrakech', es: 'Marrakech', ar: 'مراكش' },
    toppings: MRK_T, sauces: chips(...MRK_T), sauceColor: 0xc8281e, drinkColor: 0x6cb33a,
    cart: { body: 0xc4552b, trim: 0xe8c04a, awning: [0x1f7a5a, 0xf4ecdc], machine: 0x2a6aa8 }, sky: 0xf2a070,
  },
  {
    id: 'sel', flag: '🏙️', bg: 'img/sel.jpg', dish: '🍕', drink: '🧋',
    name: { en: 'Seoul', fr: 'Séoul', es: 'Seúl', ar: 'سيول' },
    toppings: SEL_T, sauces: chips(...SEL_T), sauceColor: 0xb8281e, drinkColor: 0xd9b48a,
    cart: { body: 0x2a3a8a, trim: 0xe8e0f0, awning: [0xe8447a, 0xffffff], machine: 0x1fa58a }, sky: 0x8a9ad8,
  },
  {
    id: 'cai', flag: '🔺', bg: 'img/cai.jpg', dish: '🍕', drink: '🍹',
    name: { en: 'Cairo', fr: 'Le Caire', es: 'El Cairo', ar: 'القاهرة' },
    toppings: CAI_T, sauces: chips(...CAI_T), sauceColor: 0xc8281e, drinkColor: 0xa8203a,
    cart: { body: 0xd4a017, trim: 0x2a6aa8, awning: [0x2a6aa8, 0xf4ecdc], machine: 0xc8302a }, sky: 0xf6b970,
  },
  {
    id: 'lim', flag: '⛰️', bg: 'img/lim.jpg', dish: '🍕', drink: '🥤',
    name: { en: 'Lima', fr: 'Lima', es: 'Lima', ar: 'ليما' },
    toppings: LIM_T, sauces: chips(...LIM_T), sauceColor: 0xc8281e, drinkColor: 0x5a1a4a,
    cart: { body: 0xc8202a, trim: 0xf4ecdc, awning: [0xc8202a, 0xffffff], machine: 0x2a8a5a }, sky: 0xe8a0b0,
  },
  {
    id: 'syd', flag: '🦘', bg: 'img/syd.jpg', dish: '🍕', drink: '🥤',
    name: { en: 'Sydney', fr: 'Sydney', es: 'Sídney', ar: 'سيدني' },
    toppings: SYD_T, sauces: chips(...SYD_T), sauceColor: 0xc8281e, drinkColor: 0xf6a22a,
    cart: { body: 0x1e63c9, trim: 0xf4ecdc, awning: [0x1e63c9, 0xf6d23a], machine: 0xe84a2a }, sky: 0x8ac8e8,
  },
];

export const cityOf = (id: string) => CITIES.find(c => c.id === id) ?? CITIES[0];
