export const images = {
  hero: '/hero.png',
  story: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1200&q=85',
  micro: '/products/microgreens.png',
  flowers: '/products/edible-flowers.png',
  leafy: '/products/leafy-greens.png',
  vegetables: '/products/english-vegetables.png',
  sprouts: '/products/sprouts.png',
  chef: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85',
  home: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=85',
}

export const collections = [
  { 
    no: '01',
    name: 'Microgreens',
    line: 'Young, flavourful greens with a big culinary impact.',
    image: images.micro, 
    tag: 'Fresh & vibrant' 
  },
  { 
    no: '02',
    name: 'Edible flowers',
    line: 'Colour, character and creativity for your plates.',
    image: images.flowers, 
    tag: 'Naturally expressive' 
  },
  { 
    no: '03',
    name: 'Leafy greens',
    line: 'Fresh, crisp greens for everyday kitchens.',
    image: images.leafy, 
    tag: 'Everyday goodness' 
  },
  { 
    no: '04',
    name: 'English vegetables',
    line: 'Distinctive vegetables for inspired cooking.',
    image: images.vegetables, 
    tag: 'Selected produce' 
  },
  { 
    no: '05',
    name: 'Sprouts',
    line: 'Freshly sprouted ingredients for wholesome meals.',
    image: images.sprouts, 
    tag: 'A fresh start' 
  },
]

export const lifecycleStages = [
  { 
    no: '01',
    title: 'The first step',
    name: 'Sowing',
    description: 'Carefully selected seeds are spread evenly across prepared growing trays. Every harvest begins with the right foundation.',
    detail: 'SEED SELECTION · TRAY PREPARATION',
    image: '/microgreens-story/microgreens-sowing.png' 
  },
  { 
    no: '02',
    title: 'A little patience',
    name: 'Germination',
    description: 'With moisture, warmth and the right growing conditions, tiny roots take hold and the first shoots begin to emerge.',
    detail: 'MOISTURE · DARKNESS · DAILY CHECKS',
    image: '/microgreens-story/microgreens-germination.png' 
  },
  { 
    no: '03',
    title: 'Growing towards light',
    name: 'Cultivation',
    description: 'The trays move into the growing environment, where light, airflow and careful monitoring help each variety develop.',
    detail: 'LIGHT · AIRFLOW · GROWTH MONITORING',
    image: '/microgreens-story/microgreens-cultivation.png' 
  },
  { 
    no: '04',
    title: 'At their freshest',
    name: 'Harvest',
    description: 'At the right stage, microgreens are harvested with care to preserve their delicate texture, colour and flavour.',
    detail: 'TIMELY HARVEST · GENTLE HANDLING',
    image: '/microgreens-story/microgreens-harvest.png' 
  },
  { 
    no: '05',
    title: 'Ready for the kitchen',
    name: 'Sorting & packing',
    description: 'The harvest is checked, portioned and packed in clean, food-safe packaging, ready for its journey.',
    detail: 'QUALITY CHECK · PORTIONING · PACKING',
    image: '/microgreens-story/microgreens-packing.png' 
  },
  { 
    no: '06',
    title: 'From our farm to you',
    name: 'Delivery',
    description: 'Packed orders are prepared for dispatch and delivered to chefs, kitchens and homes with freshness in mind.',
    detail: 'ORDER PREPARATION · DISPATCH · DELIVERY',
    image: '/microgreens-story/microgreens-delivery.png' 
  },
]


export type CatalogueCategory = 'Microgreens' | 'Sprouts' | 'Edible flowers' | 'Leafy greens' | 'English vegetables'
export type ProductItem = {
  id: string
  name: string
  category: CatalogueCategory
  description: string
  image: string
  packSizes: string[]
  note?: string
}

export const catalogueCategories: CatalogueCategory[] = [
  'Microgreens',
  'Sprouts',
  'Edible flowers',
  'Leafy greens',
  'English vegetables',
]

export const catalogueProducts: ProductItem[] = [
  {
    id: 'pak-choi-microgreens',
    name: 'Pak Choi Microgreens',
    category: 'Microgreens',
    description: 'Mild, crisp and refreshing, with a delicate green flavour.',
    image: images.micro,
    packSizes: ['50 g', '100 g', '250 g', '500 g'],
  },
  {
    id: 'pink-radish-microgreens',
    name: 'Pink Radish Microgreens',
    category: 'Microgreens',
    description: 'Vibrant stems with a lively, peppery radish character.',
    image: images.micro,
    packSizes: ['50 g', '100 g', '250 g', '500 g'],
  },
  {
    id: 'purple-radish-microgreens',
    name: 'Purple Radish Microgreens',
    category: 'Microgreens',
    description: 'Distinctive colour with a pleasantly bold radish bite.',
    image: images.micro,
    packSizes: ['50 g', '100 g', '250 g', '500 g'],
  },
  {
    id: 'broccoli-microgreens',
    name: 'Broccoli Microgreens',
    category: 'Microgreens',
    description: 'Tender green shoots with a mild, earthy flavour.',
    image: images.micro,
    packSizes: ['50 g', '100 g', '250 g', '500 g'],
  },
  {
    id: 'green-moong-sprouts',
    name: 'Green Moong Sprouts',
    category: 'Sprouts',
    description: 'Fresh, crisp sprouts for salads, bowls and everyday meals.',
    image: images.sprouts,
    packSizes: ['50 g', '100 g', '200 g', '500 g'],
  },
  {
    id: 'black-channa-sprouts',
    name: 'Black Channa Sprouts',
    category: 'Sprouts',
    description: 'Hearty, nutty sprouts with a satisfying bite.',
    image: images.sprouts,
    packSizes: ['50 g', '100 g', '200 g', '500 g'],
  },
  {
    id: 'horsegram-sprouts',
    name: 'Horsegram Sprouts',
    category: 'Sprouts',
    description: 'Earthy, robust sprouts for wholesome preparations.',
    image: images.sprouts,
    packSizes: ['50 g', '100 g', '200 g', '500 g'],
  },
  {
    id: 'black-eyed-pea-sprouts',
    name: 'Black-Eyed Pea Sprouts',
    category: 'Sprouts',
    description: 'Tender, mild sprouts with a soft, creamy texture.',
    image: images.sprouts,
    packSizes: ['50 g', '100 g', '200 g', '500 g'],
  },
  {
    id: 'green-pea-sprouts',
    name: 'Green Pea Sprouts',
    category: 'Sprouts',
    description: 'Sweet, fresh-tasting sprouts with a delicate crunch.',
    image: images.sprouts,
    packSizes: ['50 g', '100 g', '200 g', '500 g'],
  },
  {
    id: 'fenugreek-sprouts',
    name: 'Fenugreek Sprouts',
    category: 'Sprouts',
    description: 'Distinctive sprouts with a gently bitter, aromatic note.',
    image: images.sprouts,
    packSizes: ['50 g', '100 g', '200 g', '500 g'],
  },
  {
    id: 'mixed-sprouts',
    name: 'Mixed Sprouts',
    category: 'Sprouts',
    description: 'A balanced mix of fresh sprouts for versatile everyday use.',
    image: images.sprouts,
    packSizes: ['50 g', '100 g', '200 g', '500 g'],
  },
]
