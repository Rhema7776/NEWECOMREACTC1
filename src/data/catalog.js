
// Local product catalogue
// Product photos are stored locally in public/images.
// Original Unsplash filenames are preserved.

const publicImage = (filename) =>
  `${process.env.PUBLIC_URL || ''}/images/${filename}`

export const categories = [
  { id: 1, name: 'Fashion', slug: 'fashion' },
  { id: 2, name: 'Earpiece', slug: 'earpiece' },
  { id: 3, name: 'Watches', slug: 'watches' },
  { id: 4, name: 'Shoes', slug: 'shoes' },
  { id: 5, name: 'Home', slug: 'home' },
].map((c) => ({
  ...c,
  image: publicImage(`cat-${c.slug}.jpg`),
}))

const raw = [
  [1, 'Linen Overshirt', 89, 1, 'Relaxed overshirt in breathable washed linen. Layers over a tee or works on its own.', true],
  [2, 'Wool Blend Coat', 240, 1, 'Single-breasted coat with a clean collar and soft brushed finish.', true],
  [3, 'Pleated Trousers', 75, 1, 'High-rise trousers with a single pleat and tapered leg.'],
  [4, 'Studio Wireless Earbuds', 149, 2, 'Noise-cancelling earbuds with 30-hour battery life and a pocket-sized case.', true],
  [5, 'Over-Ear Headphones', 229, 2, 'Plush over-ear headphones with balanced sound and fold-flat design.'],
  [6, 'Sport Earphones', 59, 2, 'Sweat-resistant earphones with secure ear hooks.'],
  [7, 'Field Chronograph', 320, 3, 'Stainless steel chronograph with sapphire glass and leather strap.', true],
  [8, 'Minimal Mesh Watch', 129, 3, 'Slim 38mm watch on a fine mesh bracelet.'],
  [9, 'Leather Court Sneaker', 135, 4, 'Low-top sneaker in smooth leather with a cushioned sole.', true],
  [10, 'Suede Chelsea Boot', 190, 4, 'Elastic-sided suede boots with a durable rubber sole.'],
  [11, 'Stoneware Mug Set', 42, 5, 'Set of four hand-glazed stoneware mugs.'],
  [12, 'Ceramic Table Lamp', 110, 5, 'Matte ceramic base with a linen shade and warm light.', true],
]

const slugify = (t) =>
  t.toLowerCase().replace(/[^a-z0-9]+/g, '-')

// Exact original filenames of downloaded Unsplash images.
// Do not rename these files.

const productPhotos = {
  1: [
    
    'margo-evardson-QpvMdWqFe1s-unsplash.jpg',
    'joel-timothy-x4-PSgzshHE-unsplash.jpg',
    'margo-evardson-VgjybjeuA6c-unsplash.jpg',
  ],

  2: [
    'iam_os-IfYu591uS8A-unsplash.jpg',
    'tamara-harhai-A5nuQ2Lvg40-unsplash.jpg',
    'bundo-kim-zkHv9pvrE9U-unsplash.jpg',
  ],

  3: [
    'smithsonian-OuzTd8LqEuo-unsplash.jpg',
    'engin-akyurt-VfMYOyPCWi0-unsplash.jpg',
    'mcfollis-6WWYdz3vU8k-unsplash.jpg',
  ],

  4: [
    'john-m-smit-Mc5EwlPC3zA-unsplash.jpg',
    'james-gibson-dQiqWGj847c-unsplash.jpg',
    'levi-loot-SVygRXtSd1g-unsplash.jpg',
  ],

  5: [
    'luke-peterson-lUMj2Zv5HUE-unsplash.jpg',
    'lee-campbell-GI6L2pkiZgQ-unsplash.jpg',
    'ervo-rocks-Zam8TvEgN5o-unsplash.jpg',
  ],

  6: [
    'hakii-official-ExVXEyH89UE-unsplash.jpg',
    'hakii-official-u4st9SaLPdY-unsplash.jpg',
    'kieran-halford-wWCflKBf8vw-unsplash.jpg',
  ],

  7: [
    'robert-torres-uXMctv7UCu8-unsplash.jpg',
    'vvs--KRN2kU9e1s-unsplash.jpg',
    'pat-taylor-12V36G17IbQ-unsplash.jpg',
  ],

  8: [
    'noe-canivet-xoG32wJTn2o-unsplash.jpg',
    'luan-fonseca-RRcr_q1O3po-unsplash.jpg',
    'luan-fonseca-Nd4qBCAwNDc-unsplash.jpg',
  ],

  9: [
    'riyan-ong-j1PxAa2U-T4-unsplash.jpg',
    'the-dk-photography-jc0o2j7T5LA-unsplash.jpg',
    'ervan-m-wirawan-PUw24-taMKc-unsplash.jpg',
  ],

  10: [
    'gonzalo-mendiola-qZ8fcK8q65g-unsplash.jpg',
    'rydale-clothing-VbF2tQsjhOM-unsplash.jpg',
    'noah-smith-miNo_SFAcws-unsplash.jpg',
  ],

  11: [
    'moon-moons-jTlmZi9fUr8-unsplash.jpg',
    'amy-parkes-_IkXgxJZDWA-unsplash.jpg',
    'eric-prouzet-5lUMTeo7-bE-unsplash.jpg',
  ],

  12: [
    'ochir-erdene-oyunmedeg-nPyUKODwjD8-unsplash.jpg',
    'monty-allen-KqgkVv0UzqE-unsplash.jpg',
    'i-m__prakhar-kont-AgU9-qsNc1Y-unsplash.jpg',
  ],
}

// Keep the existing SVG assets as fallbacks.
const placeholder = (title, n) =>
  publicImage(`p-${slugify(title)}-${n}.svg`)

export const products = raw.map(
  ([id, title, price, catId, description, featured = false]) => ({
    id,
    title,
    price,
    description,
    featured,

    category: categories.find((c) => c.id === catId),

    // Load the actual downloaded photographs.
    images: productPhotos[id].map((filename) =>
      publicImage(filename)
    ),

    // Existing SVG fallback images.
    fallbacks: [1, 2, 3].map((n) =>
      placeholder(title, n)
    ),

    slug: slugify(title),
  })
)

export const getProduct = (id) =>
  products.find((p) => p.id === Number(id)) || null

export const getCategory = (id) =>
  categories.find((c) => c.id === Number(id)) || null

export const getProductsByCategory = (id) =>
  products.filter((p) => p.category.id === Number(id))

export const getRelated = (product) =>
  products.filter(
    (p) =>
      p.category.id === product.category.id &&
      p.id !== product.id
  )

export const searchProducts = (query) => {
  const q = query.trim().toLowerCase()

  if (!q) return []

  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  )
}
