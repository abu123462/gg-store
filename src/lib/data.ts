export type CategoryId = 'audio' | 'wear' | 'accessories' | 'living' | 'tech' | 'ritual'

export interface Category {
  id: CategoryId
  name: string
  blurb: string
  image: string
}

export interface ColorOption {
  name: string
  hex: string
  image?: string
}

export interface Product {
  slug: string
  name: string
  category: CategoryId
  price: number
  compareAt?: number
  tagline: string
  description: string
  images: string[]
  colors?: ColorOption[]
  sizes?: string[]
  stock: number
  featured?: boolean
  trending?: boolean
  isNew?: boolean
  details: string[]
}

const base = import.meta.env.BASE_URL
export const img = (name: string, small = false) => `${base}img/${name}${small ? '-sm' : ''}.webp`

export const categories: Category[] = [
  { id: 'audio', name: 'Audio', blurb: 'Sound, without noise.', image: 'halo' },
  { id: 'wear', name: 'Wear', blurb: 'Uniforms for modern life.', image: 'phantom' },
  { id: 'accessories', name: 'Accessories', blurb: 'Small things, said well.', image: 'shades' },
  { id: 'living', name: 'Living', blurb: 'Objects that hold a room.', image: 'arc' },
  { id: 'tech', name: 'Tech', blurb: 'Tools that disappear.', image: 'keys' },
  { id: 'ritual', name: 'Ritual', blurb: 'Daily care, distilled.', image: 'ritual' },
]

export const products: Product[] = [
  {
    slug: 'halo-wireless-headphones',
    name: 'Halo Wireless',
    category: 'audio',
    price: 349,
    tagline: 'Noise-cancelling headphones',
    description:
      'Halo wraps you in quiet. Adaptive noise cancelling, 40-hour battery and memory-foam cushions wrapped in protein leather, tuned for long listening without fatigue.',
    images: ['halo', 'halo-white'],
    colors: [
      { name: 'Obsidian', hex: '#151515', image: 'halo' },
      { name: 'Graphite', hex: '#4a4b4f', image: 'halo-white' },
    ],
    stock: 24,
    featured: true,
    trending: true,
    details: ['40-hour battery, 10 min charge = 5 hours', 'Adaptive noise cancelling', 'Bluetooth 5.4, multipoint', 'Weight 254 g'],
  },
  {
    slug: 'studio-monitor-headphones',
    name: 'Studio Monitor',
    category: 'audio',
    price: 189,
    tagline: 'Wired studio headphones',
    description:
      'Built for the studio and the long commute. A flat, honest response, a detachable braided cable and swivel cups that fold flat into their case.',
    images: ['studio'],
    stock: 40,
    details: ['50 mm dynamic drivers', 'Detachable 3 m braided cable', 'Swivel and fold design', 'Replaceable ear pads'],
  },
  {
    slug: 'monolith-speaker',
    name: 'Monolith Speaker',
    category: 'audio',
    price: 429,
    compareAt: 499,
    tagline: 'Active bookshelf pair',
    description:
      'A sculptural pair of active speakers in walnut-edged cabinets. Room-filling warmth from a footprint the size of a hardback book.',
    images: ['monolith'],
    stock: 6,
    trending: true,
    details: ['2 × 60 W class-D amplification', 'Optical, USB-C and Bluetooth inputs', 'Walnut side panels', 'Remote included'],
  },
  {
    slug: 'phantom-runner',
    name: 'Phantom Runner',
    category: 'wear',
    price: 220,
    tagline: 'Featherweight knit sneaker',
    description:
      'A sock-like knit upper on a responsive foam sole. Phantom weighs almost nothing and goes from pavement to dinner without asking.',
    images: ['phantom'],
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
    stock: 18,
    featured: true,
    trending: true,
    isNew: true,
    details: ['Recycled engineered knit upper', 'Responsive foam midsole', 'Weight 210 g (size 42)', 'Machine washable'],
  },
  {
    slug: 'verde-derby',
    name: 'Verde Derby',
    category: 'wear',
    price: 310,
    tagline: 'Suede, hand finished',
    description:
      'A classic derby rendered in deep-sea suede. Blake-stitched, leather lined, and finished by hand in a small workshop in Portugal.',
    images: ['derby'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    stock: 9,
    details: ['Italian calf suede', 'Blake-stitched leather sole', 'Leather lining', 'Made in Portugal'],
  },
  {
    slug: 'rider-jacket',
    name: 'Rider Jacket',
    category: 'wear',
    price: 890,
    tagline: 'Lambskin biker',
    description:
      'A biker jacket cut close and softened over time. Buttery lambskin, polished hardware, and a quilted lining that keeps the shape for decades.',
    images: ['rider'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: 3,
    featured: true,
    details: ['Full-grain lambskin', 'Nickel-free zips', 'Quilted cupro lining', 'Specialist leather clean only'],
  },
  {
    slug: 'essential-tee',
    name: 'Essential Tee',
    category: 'wear',
    price: 65,
    tagline: 'Heavyweight organic cotton',
    description:
      'The T-shirt we wear every day. 240 gsm organic cotton, a structured collar that keeps its shape, and a boxy cut that falls just right.',
    images: ['tee'],
    colors: [
      { name: 'Chalk', hex: '#f1efe9' },
      { name: 'Black', hex: '#111' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    stock: 80,
    details: ['240 gsm organic cotton', 'Pre-shrunk', 'Ribbed collar', 'Made in Portugal'],
  },
  {
    slug: 'cloud-hoodie',
    name: 'Cloud Hoodie',
    category: 'wear',
    price: 145,
    tagline: 'Brushed loopback fleece',
    description:
      'Soft as the name, heavy enough to feel substantial. Brushed loopback fleece with a double-layer hood and hidden phone pocket.',
    images: ['hoodie'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 0,
    details: ['480 gsm cotton fleece', 'Double-layer hood', 'Hidden zip pocket', 'Garment dyed'],
  },
  {
    slug: 'noir-shades',
    name: 'Noir Shades',
    category: 'accessories',
    price: 240,
    tagline: 'Acetate, polarised',
    description:
      'A timeless frame in hand-polished acetate with polarised lenses that cut glare and keep colour true.',
    images: ['shades'],
    stock: 32,
    featured: true,
    trending: true,
    details: ['Hand-polished Italian acetate', 'Polarised CR-39 lenses', 'UV400 protection', 'Leather case included'],
  },
  {
    slug: 'pure-watch',
    name: 'Pure Watch',
    category: 'accessories',
    price: 395,
    tagline: 'Minimal, 38 mm',
    description:
      'Nothing on the dial that does not need to be there. A ceramic case, sapphire crystal and a strap that clicks on and off in a second.',
    images: ['pure'],
    stock: 14,
    isNew: true,
    featured: true,
    trending: true,
    details: ['38 mm ceramic case', 'Sapphire crystal', 'Swiss quartz movement', '5 ATM water resistance'],
  },
  {
    slug: 'transit-backpack',
    name: 'Transit Backpack',
    category: 'accessories',
    price: 260,
    tagline: 'Weatherproof, 20 L',
    description:
      'One bag for the week. A weatherproof shell, a padded 16-inch sleeve and a clamshell opening that lets you see everything at once.',
    images: ['transit'],
    stock: 21,
    details: ['20 L capacity', 'Recycled weatherproof nylon', 'Padded 16-inch laptop sleeve', 'Lifetime warranty'],
  },
  {
    slug: 'pulse-smartwatch',
    name: 'Pulse Smartwatch',
    category: 'tech',
    price: 449,
    tagline: 'Health, quietly tracked',
    description:
      'Heart rate, sleep and training load in a case that looks like jewellery. Pulse goes a week between charges and stays silent until it matters.',
    images: ['pulse', 'pulse-2'],
    stock: 16,
    trending: true,
    details: ['AMOLED always-on display', '7-day battery', 'ECG and SpO₂ sensors', 'Water resistant to 50 m'],
  },
  {
    slug: 'keys-75-keyboard',
    name: 'Keys 75',
    category: 'tech',
    price: 219,
    tagline: 'Mechanical, hot-swap',
    description:
      'A 75% mechanical keyboard with a gasket-mounted aluminium case, hot-swappable switches and PBT keycaps in a colourway we could not stop looking at.',
    images: ['keys'],
    stock: 11,
    featured: true,
    isNew: true,
    details: ['Gasket-mounted CNC aluminium case', 'Hot-swap linear switches', 'Double-shot PBT keycaps', 'USB-C and Bluetooth'],
  },
  {
    slug: 'arc-floor-lamp',
    name: 'Arc Lamp',
    category: 'living',
    price: 540,
    tagline: 'Steel, adjustable head',
    description:
      'An industrial lamp softened for the home. Powder-coated steel, an adjustable head and a dimmer built into the cord.',
    images: ['arc'],
    stock: 8,
    trending: true,
    details: ['Powder-coated steel', 'Adjustable shade', 'Inline dimmer', 'E27 bulb included'],
  },
  {
    slug: 'dome-pendant',
    name: 'Dome Pendant',
    category: 'living',
    price: 280,
    tagline: 'Spun aluminium',
    description:
      'A clean dome of spun aluminium that throws a warm pool of light over a dining table, with a satin white interior to soften the glare.',
    images: ['dome'],
    stock: 19,
    details: ['Spun aluminium shade, Ø 40 cm', '3 m textile cord', 'Satin white interior', 'Dimmable'],
  },
  {
    slug: 'stone-vessels',
    name: 'Stone Vessels',
    category: 'living',
    price: 120,
    tagline: 'Set of three',
    description:
      'Three slip-cast vessels with a stone-like matte glaze. Beautiful empty, better with a single dried stem.',
    images: ['vessels'],
    stock: 27,
    details: ['Slip-cast stoneware', 'Matte mineral glaze', 'Heights 18, 22 and 26 cm', 'Hand finished'],
  },
  {
    slug: 'atelier-lounge-chair',
    name: 'Atelier Chair',
    category: 'living',
    price: 1150,
    tagline: 'Bouclé, tufted',
    description:
      'A small lounge chair with a deep tufted back, upholstered in ivory bouclé on turned legs. Made to order in limited runs.',
    images: ['atelier'],
    stock: 0,
    details: ['Ivory wool bouclé', 'Solid beech frame', 'Lacquered turned legs', 'Made to order'],
  },
  {
    slug: 'bare-stool',
    name: 'Bare Stool',
    category: 'living',
    price: 190,
    tagline: 'Whitewashed ash',
    description:
      'A counter stool with nothing to hide. Solid ash, whitewashed and oiled, joined without a single screw.',
    images: ['stool'],
    stock: 12,
    details: ['Solid ash', 'Whitewash oil finish', 'Seat height 65 cm', 'Screwless joinery'],
  },
  {
    slug: 'ritual-body-set',
    name: 'Ritual Set',
    category: 'ritual',
    price: 85,
    compareAt: 102,
    tagline: 'Serum, wash and lotion',
    description:
      'Three steps, one shelf. A repairing serum, a gentle wash and a body lotion, scented with vetiver and fig.',
    images: ['ritual', 'ritual-2'],
    stock: 44,
    featured: true,
    details: ['Vegan and cruelty free', 'Recyclable aluminium bottles', 'Vetiver, fig and cedar', '3 × 200 ml'],
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const getCategory = (id: string) => categories.find((c) => c.id === id)

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export const PROMO = { code: 'GGFIRST', rate: 0.15 }
export const FREE_SHIPPING = 250
