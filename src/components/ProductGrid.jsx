import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry'
import ProductContainer from './ProductContainer'

export default function ProductGrid({ products, empty = 'No products found.' }) {
  if (!products.length) return <p className='empty-state'>{empty}</p>
  return (
    <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 600: 2, 900: 3, 1200: 4 }}>
      <Masonry gutter='28px'>
        {products.map((p) => <ProductContainer key={p.id} {...p} />)}
      </Masonry>
    </ResponsiveMasonry>
  )
}
