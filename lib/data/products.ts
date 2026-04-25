/**
 * Product data constants
 * Static product catalogue used across product grid and showcase sections.
 */

export interface Product {
  id: string;
  name: string;
  nameLocal?: string;
  price: number;
  unit: string;
  image: string;
  category: "imported" | "local";
  badges: string[];
  style?: {
    color?: string;
    background?: string;
  };
  shortDescription: string;
  tags: string[];
}

interface Drinks {
  id: number;
  img: string;
  title: string;
  desc: string;
  angle: number;
  price?: number;
}

export const items: Drinks[] = [
  {
    id: 1,
    img: '/images/products/ad-1.webp',
    title: 'Moi Poppins',
    desc: 'Boba Mango',
    angle: 0,
    price: 4.99
  },
  {
    id: 2,
    img: '/images/products/ad-5.webp',
    title: 'Rio',
    desc: 'Pineapple Juice',
    angle: 45,
    price: 5.49
  },
  {
    id: 3,
    img: '/images/products/ad-3.webp',
    title: 'Moi Poppins',
    desc: 'Boba Peach',
    angle: 90,
    price: 6.29
  },
  {
    id: 4,
    img: '/images/products/ad-7.webp',
    title: 'Paper Boat',
    desc: 'Mango Flavored Drink with a Hint of Cardamom',
    angle: 135,
    price: 4.99
  },
  {
    id: 5,
    img: '/images/products/ad-2.avif',
    title: 'Moi Poppins',
    desc: 'Boba Grapes with Popping Boba',
    angle: 180,
    price: 5.99
  },
  {
    id: 6,
    img: '/images/products/ad-6.webp',
    title: 'Filter',
    desc: '100% Juice • No Additives',
    angle: 270,
    price: 4.02
  },
  {
    id: 7,
    img: '/images/products/ad-4.avif',
    title: 'Mot Soi',
    desc: 'Popping Boba Strawberry',
    angle: 225,
    price: 6.49
  },
  {
    id: 8,
    img: '/images/products/ad-8.jpeg',
    title: 'Refresh',
    desc: 'Lemonade with a Twist',
    angle: 315,
    price: 5.29
  },
];

const IMAGE_CACHE_BUSTER = "20260421";

export const PRODUCTS: Product[] = [
  {
    id: "harum-manis-mango",
    name: "Harum Manis Mango",
    nameLocal: "Mangga Harum Manis",
    price: 3.5,
    unit: "kg",
    image: `/images/product-mango.png?v=${IMAGE_CACHE_BUSTER}`,
    category: "local",
    badges: [],
    shortDescription:
      "Exceptionally sweet with thick flesh and a rich aroma. Harvested at peak ripeness from East Java orchards.",
    tags: ["Vitamin C", "Antioxidant", "High Fiber"],
  },
  {
    id: "muscat-grapes",
    name: "Muscat Grapes",
    nameLocal: "Anggur Muscat",
    price: 8.5,
    unit: "kg",
    image: `/images/product-grapes.png?v=${IMAGE_CACHE_BUSTER}`,
    category: "imported",
    badges: ["Imported Fruit", "Popular"],
    style: {
      color: "",
      background: "rgba(45,90,39,0.12)",
    },
    shortDescription:
      "Crispy green grapes with a candy-like sweetness. Seedless and perfect as a healthy snack.",
    tags: ["Resveratrol", "Seedless", "Crisp"],
  },
  {
    id: "sweet-banana",
    name: "Sweet Banana",
    nameLocal: "Pisang Ambon",
    price: 3.5,
    unit: "kg",
    image: `/images/product-banana.png?v=${IMAGE_CACHE_BUSTER}`,
    category: "local",
    badges: ["Local Fruit", "Popular"],
    style: {
      color: "var(--color-fresh-green)",
      background: "rgba(45,90,39,0.12)",
    },
    shortDescription:
      "Deep red hue with a satisfying crunch and intense sweetness. Best enjoyed chilled as a hot day snack.",
    tags: ["Vitamin D", "Electrolytes", "High Fiber"],
  },
  {
    id: "premium-red-apple",
    name: "Premium Red Apple",
    price: 6.0,
    unit: "kg",
    image: `/images/product-strawberry.png?v=${IMAGE_CACHE_BUSTER}`,
    category: "imported",
    badges: ["Imported Fruit"],
    shortDescription:
      "Crispy, sweet red apples handpicked from the finest orchards. Rich in antioxidants and natural sweetness.",
    tags: ["Pesticide free", "Freshly harvested"],
  },
  {
    id: "imported-green-kiwi",
    name: "Imported Green Kiwi",
    price: 7.5,
    unit: "kg",
    image: `/images/product-grapes.png?v=${IMAGE_CACHE_BUSTER}`,
    category: "imported",
    badges: ["Imported Fruit"],
    shortDescription:
      "Refreshingly tangy-sweet green kiwi bursting with Vitamin C and dietary fiber.",
    tags: ["High in Vitamin", "Dietary Fiber"],
  },
  {
    id: "ripe-california-papaya",
    name: "Ripe California Papaya",
    price: 4.5,
    unit: "kg",
    image: `/images/product-mango.png?v=${IMAGE_CACHE_BUSTER}`,
    category: "imported",
    badges: ["Imported Fruit"],
    shortDescription:
      "Buttery-soft California papaya harvested at peak ripeness. Loaded with papain enzymes.",
    tags: ["Naturally sweet", "No preservatives"],
  },
];

export const FRESH_STATS = [
  { label: "Happy Customers", value: "10K+" },
  { label: "Fruit Varieties", value: "80+" },
  { label: "Partner Farms", value: "50+" },
  { label: "Cities Covered", value: "25+" },
];

export const TICKER_ITEMS = [
  { emoji: "🍐", label: "Keranjang Hadiah" },
  { emoji: "🥬", label: "Organik" },
  { emoji: "🍊", label: "Jeruk & Citrus" },
  { emoji: "🍇", label: "Buah Tropis" },
  { emoji: "🍍", label: "Buah Musiman" },
];

export const PROMISE_FEATURES = [
  {
    icon: "🚚",
    label: "Nationwide delivery coverage",
  },
  {
    icon: "📍",
    label: "Real-time order tracking",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote: "Since switching to Fresh, my family has been eating more fruits than ever. The quality and freshness are unmatched.",
    author: "Bu Sari",
    role: "Mother & Homemaker",
    context: "I used to struggle to get my kids to eat fruits, but now they ask for them every day. Fresh has truly transformed our family's eating habits.",
    image: "/images/woman-holding-fresh-red-apple.avif?v=20260421",
    filter: "Family"
  },
  {
    id: 2,
    quote: "I only had one basket of vegetables. Now, I have a stall and send my son to school with proper shoes and lunch.",
    author: "Bu Budi",
    role: "Segar Owner",
    context: "My community calls me 'Bu para buah' - I smile because I feel strong.",
    image: "/images/girl-holding-dragon-fruit.jpg?v=20260421",
    filter: "Health"
  },
  {
    id: 3,
    quote: "The freshness of the organic guava is unmatched. My children finally love eating fruits every single morning.",
    author: "Siti Aminah",
    role: "Health Enthusiast",
    context: "Finding chemical-free produce used to be a struggle until I found Fresh.",
    image: "/images/handsome-guy-holding-oranges.jpg?v=20260421",
    filter: "Price"
  },
  {
    id: 4,
    quote: "As a wholesale buyer, the price point for this level of premium quality is exactly what my business needed to grow.",
    author: "Bambang H.",
    role: "Restaurant Owner",
    context: "Consistency is key in the food industry, and they deliver every time.",
    image: "/images/person-holding-fruits.png?v=20260421",
    filter: "Quality"
  }
];
