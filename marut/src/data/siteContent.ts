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


export type LifecycleJourneyId = 'microgreens' | 'leafy-greens' | 'sprouts'

export type LifecycleStage = {
  no: string
  title: string
  name: string
  description: string
  detail: string
  image: string
}

export type LifecycleJourney = {
  id: LifecycleJourneyId
  label: string
  description: string
  stages: LifecycleStage[]
}

// The new journeys reuse their existing category image until dedicated
// lifecycle photography is supplied. Replace these image paths stage-by-stage later.
const leafyPlaceholder = '/products/leafy-greens.png'
const sproutsPlaceholder = '/products/sprouts.png'

export const lifecycleJourneys: LifecycleJourney[] = [
  {
    id: 'microgreens',
    label: 'Microgreens',
    description: 'Follow the journey of our microgreens — from the first seed to the moment they reach your kitchen.',
    stages: lifecycleStages,
  },
  {
    id: 'leafy-greens',
    label: 'Hydroponic leafy greens',
    description: 'Discover how our leafy greens grow in a carefully managed hydroponic environment, from young seedlings to fresh harvest.',
    stages: [
      { no: '01', title: 'A strong beginning', name: 'Seedling preparation', description: 'Selected seeds are placed into suitable growing media and given the moisture and care they need to begin developing.', detail: 'SEED SELECTION · GROWING MEDIA · MOISTURE', image: '/hydroponics-story/hyrdroponics-seed_preparation.png' },
      { no: '02', title: 'The first leaves', name: 'Nursery growth', description: 'Young seedlings develop in the nursery while their early growth and root development are monitored.', detail: 'NURSERY CARE · ROOT DEVELOPMENT · MONITORING', image: '/hydroponics-story/hydroponics-nursery.png' },
      { no: '03', title: 'Into the system', name: 'Transplanting', description: 'Healthy seedlings are carefully transferred into the hydroponic growing channels with enough room to develop.', detail: 'SEEDLING SELECTION · TRANSPLANTING · SPACING', image: '/hydroponics-story/hydroponics-transplant.png' },
      { no: '04', title: 'Growing with precision', name: 'Hydroponic growth', description: 'Plants grow with access to circulating nutrient solution, light and airflow while key growing conditions are monitored.', detail: 'NUTRIENT SOLUTION · LIGHT · WATER QUALITY', image: '/hydroponics-story/hydroponics-cultivation.png' },
      { no: '05', title: 'At the right stage', name: 'Harvest', description: 'Leafy greens are harvested at the appropriate stage and handled carefully to preserve their freshness and texture.', detail: 'MATURITY CHECK · HARVEST · GENTLE HANDLING', image: '/hydroponics-story/hydroponics-cultivation.png' },
      { no: '06', title: 'Fresh from the farm', name: 'Packing & delivery', description: 'The harvest is checked, packed in suitable food-safe packaging and prepared for delivery.', detail: 'QUALITY CHECK · PACKING · DISPATCH', image: '/hydroponics-story/hydroponics-packing.png' },
    ],
  },
  {
    id: 'sprouts',
    label: 'Sprouts',
    description: 'Follow the simple, careful process that turns selected seeds into fresh, ready-to-enjoy sprouts.',
    stages: [
      { no: '01', title: 'Choosing well', name: 'Seed selection', description: 'Suitable seeds are selected and checked before the sprouting process begins.', detail: 'SEED SELECTION · VISUAL INSPECTION', image: '/sprouts-story/sprouts-sorting.png' },
      { no: '02', title: 'Preparing the seeds', name: 'Washing & soaking', description: 'Seeds are washed and soaked in clean water to prepare them for germination.', detail: 'WASHING · CLEAN WATER · SOAKING', image: '/sprouts-story/sprouts-washing.png' },
      { no: '03', title: 'The start of growth', name: 'Draining', description: 'After soaking, excess water is drained so the seeds remain moist while allowing appropriate airflow.', detail: 'DRAINING · MOISTURE · AIRFLOW', image: '/sprouts-story/sprouts-draining.png' },
      { no: '04', title: 'A fresh transformation', name: 'Germination', description: 'The seeds are kept under controlled, hygienic conditions and monitored as the first shoots emerge.', detail: 'GERMINATION · RINSING · HYGIENE CHECKS', image: '/sprouts-story/sprouts-germination.png' },
      { no: '05', title: 'Checked with care', name: 'Quality inspection', description: 'The sprouts are inspected for freshness and consistency before they are prepared for packing.', detail: 'FRESHNESS · CONSISTENCY · QUALITY CHECK', image: '/sprouts-story/sprouts-inspection.png' },
      { no: '06', title: 'Ready to enjoy', name: 'Packing & delivery', description: 'Fresh sprouts are packed in suitable food-safe containers and prepared for a timely journey to the customer.', detail: 'PORTIONING · PACKING · DISPATCH', image: '/sprouts-story/sprouts-packing.png' },
    ],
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
