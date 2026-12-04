export type Category = 'all' | 'kitchen' | 'desk' | 'home' | 'care'

export type Product = {
  id: string
  asin: string
  name: string
  blurb: string
  priceLabel: string
  category: Exclude<Category, 'all'>
  image: string
  imageAlt: string
  badge?: string
}

/** Curated catalog — swap ASINs anytime; prices are approximate guide labels. */
export const products: Product[] = [
  {
    id: 'cast-iron-skillet',
    asin: 'B00006JSUB',
    name: 'Lodge 12" Cast Iron Skillet',
    blurb: 'One pan that outlasts trends. Sear, bake, and pass it on.',
    priceLabel: 'About $30',
    category: 'kitchen',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Cast iron skillet on a wooden counter',
    badge: 'Editor pick',
  },
  {
    id: 'pour-over-kettle',
    asin: 'B000IKQ3F2',
    name: 'Hario V60 Buono Kettle',
    blurb: 'A quiet morning ritual with precise, slow pours.',
    priceLabel: 'About $45',
    category: 'kitchen',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Coffee pour-over setup on a table',
  },
  {
    id: 'instant-pot',
    asin: 'B00FLYWNYQ',
    name: 'Instant Pot Duo 7-in-1',
    blurb: 'Weeknight pressure cooking without a counter full of gadgets.',
    priceLabel: 'About $90',
    category: 'kitchen',
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Bright modern kitchen ready for cooking',
    badge: 'Best seller',
  },
  {
    id: 'desk-lamp',
    asin: 'B0756K7Q1Z',
    name: 'Adjustable LED Desk Lamp',
    blurb: 'Warm light that stays out of the way while you work.',
    priceLabel: 'About $35',
    category: 'desk',
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Warm pendant lamp lighting a quiet room',
  },
  {
    id: 'notebook',
    asin: 'B08HVX5X8X',
    name: 'Leuchtturm1917 Hardcover Notebook',
    blurb: 'Heavy paper for lists, sketches, and half-formed plans.',
    priceLabel: 'About $20',
    category: 'desk',
    image:
      'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Open notebook with pen on a desk',
  },
  {
    id: 'wool-throw',
    asin: 'B07N1ZQH8M',
    name: 'Cozy Knit Throw Blanket',
    blurb: 'Weight without bulk — for reading chairs and cool evenings.',
    priceLabel: 'About $40',
    category: 'home',
    image:
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Soft bedding and throw textiles on a bed',
    badge: 'Seasonal',
  },
  {
    id: 'diffuser',
    asin: 'B07P9X3K2R',
    name: 'Essential Oil Diffuser',
    blurb: 'Soft mist and a calm silhouette for bedrooms and baths.',
    priceLabel: 'About $25',
    category: 'care',
    image:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Ceramic diffuser with soft ambient light',
  },
  {
    id: 'chef-knife',
    asin: 'B00005OL41',
    name: 'Victorinox Fibrox 8" Chef Knife',
    blurb: 'Balance and edge that make prep feel less like work.',
    priceLabel: 'About $50',
    category: 'kitchen',
    image:
      'https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Chef knife on a cutting board',
  },
  {
    id: 'monitor-stand',
    asin: 'B08DFTH5T9',
    name: 'Bamboo Monitor Stand',
    blurb: 'Lift the screen, clear the clutter, keep cables honest.',
    priceLabel: 'About $35',
    category: 'desk',
    image:
      'https://images.unsplash.com/photo-1598301257982-0cf014dabbcd?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Organized desk with monitor and workspace accessories',
  },
  {
    id: 'body-brush',
    asin: 'B01N5IB20Q',
    name: 'Natural Dry Body Brush',
    blurb: 'A simple morning reset that takes under two minutes.',
    priceLabel: 'About $12',
    category: 'care',
    image:
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Natural bath and care products arranged neatly',
  },
  {
    id: 'glass-carafe',
    asin: 'B07G5J1H2K',
    name: 'Glass Water Carafe',
    blurb: 'Water that looks like it belongs on the table.',
    priceLabel: 'About $25',
    category: 'home',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Clear glass bottle of water on a surface',
  },
  {
    id: 'headphones',
    asin: 'B0CCZ26B5V',
    name: 'Sony WH-1000XM5 Headphones',
    blurb: 'Focus hours without the open-office soundtrack.',
    priceLabel: 'About $350',
    category: 'desk',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Over-ear headphones on a desk surface',
    badge: 'High convert',
  },
]

export const categories: { id: Category; label: string }[] = [
  { id: 'all', label: 'All picks' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'desk', label: 'Desk' },
  { id: 'home', label: 'Home' },
  { id: 'care', label: 'Care' },
]
