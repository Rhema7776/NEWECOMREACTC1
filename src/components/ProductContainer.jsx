import { Link } from 'react-router-dom'
import ProductImage from './ProductImage'
import formatCurrency from '../utils/formatCurrency'

export default function ProductContainer({ id, images, fallbacks, price, title, category }) {
  return (
    <Link to={`/products/${id}`} className='product-card'>
      <div className='product-card__img'><ProductImage src={images[0]} fallback={fallbacks[0]} alt={title} loading='lazy' /></div>
      <div className='product-card__meta'>
        <div><p className='product-card__title'>{title}</p><p className='muted small'>{category?.name}</p></div>
        <p className='product-card__price'>{formatCurrency(price)}</p>
      </div>
    </Link>
  )
}
