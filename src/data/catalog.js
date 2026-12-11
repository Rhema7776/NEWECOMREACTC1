// Local product catalogue: replaces the old external API.
// Prefix public assets with CRA's PUBLIC_URL so they work on the deployed base path too.
const publicImage = (filename) => `${process.env.PUBLIC_URL || ''}/images/${filename}`
export const categories = [
  { id: 1, name: 'Fashion', slug: 'fashion' },
  { id: 2, name: 'Earpiece', slug: 'earpiece' },
  { id: 3, name: 'Watches', slug: 'watches' },
  { id: 4, name: 'Shoes', slug: 'shoes' },
  { id: 5, name: 'Home', slug: 'home' },
].map((c) => ({ ...c, image: publicImage(`cat-${c.slug}.svg`) }))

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

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-')
// Interim photos: Creative Commons Flickr images via LoremFlickr, matched by keyword.
// `lock` pins the same photo each time. Swap for your own photos before treating the site as final.
const photoKeywords = {
  1: 'linen,shirt/all', 2: 'wool,coat/all', 3: 'trousers', 4: 'earbuds', 5: 'headphones', 6: 'earphones',
  7: 'chronograph', 8: 'wristwatch', 9: 'sneakers', 10: 'chelsea,boots/all', 11: 'mugs', 12: 'table,lamp/all',
}
const photo = (id, n) => `https://loremflickr.com/600/750/${photoKeywords[id]}?lock=${id * 10 + n}`
const placeholder = (title, n) => publicImage(`p-${slugify(title)}-${n}.svg`)

export const products = raw.map(([id, title, price, catId, description, featured = false]) => ({
  id, title, price, description, featured,
  category: categories.find((c) => c.id === catId),
  images: [1, 2, 3].map((n) => photo(id, n)),
  fallbacks: [1, 2, 3].map((n) => placeholder(title, n)),
  slug: slugify(title),
}))

export const getProduct = (id) => products.find((p) => p.id === Number(id)) || null
export const getCategory = (id) => categories.find((c) => c.id === Number(id)) || null
export const getProductsByCategory = (id) => products.filter((p) => p.category.id === Number(id))
export const getRelated = (product) =>
  products.filter((p) => p.category.id === product.category.id && p.id !== product.id)
export const searchProducts = (query) => {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return products.filter((p) =>
    p.title.toLowerCase().includes(q) ||
    p.category.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q))
}
