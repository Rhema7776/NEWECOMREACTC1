# Product photos

The store currently loads interim photos from LoremFlickr (see src/data/catalog.js).
To use your own: put JPGs here named <product-slug>-1.jpg (e.g. linen-overshirt-1.jpg), then in catalog.js change the photo() line to:

  const photo = (id, n) => publicImage(`products/${slugify(raw.find((r) => r[0] === id)[1])}-${n}.jpg`)

Any missing file falls back to the placeholder automatically.
