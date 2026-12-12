import { AiOutlineMinus, AiOutlinePlus } from 'react-icons/ai'
import { Link } from 'react-router-dom'
import { useStateContext } from '../lib/ContextApi'
import ProductImage from './ProductImage'
import formatCurrency from '../utils/formatCurrency'

export default function BagItem({ id, data }) {
  const { removeFromBag, increaseBagQuantity, decreaseBagQuantity, getItemQuantity } = useStateContext()
  const item = data?.find((p) => p.id === id)
  if (!item) return null
  const qty = getItemQuantity(id)
  return (
    <div className='bag-item'>
      <Link to={`/products/${id}`}><ProductImage src={item.images[0]} fallback={item.fallbacks[0]} alt={item.title} /></Link>
      <div className='bag-item__body'>
        <p className='product-card__title'>{item.title}</p>
        <p className='muted small'>{formatCurrency(item.price)} each</p>
        <div className='qty'>
          <button aria-label='Decrease quantity' onClick={() => decreaseBagQuantity(id)}><AiOutlineMinus /></button>
          <span>{qty}</span>
          <button aria-label='Increase quantity' onClick={() => increaseBagQuantity(id)}><AiOutlinePlus /></button>
        </div>
        <button className='link-btn' onClick={() => removeFromBag(id)}>Remove</button>
      </div>
      <p className='product-card__price'>{formatCurrency(item.price * qty)}</p>
    </div>
  )
}
