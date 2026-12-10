import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useStateContext } from '../lib/ContextApi'
import BagItem from '../components/BagItem'
import formatCurrency from '../utils/formatCurrency'
import { products } from '../data/catalog'

export default function Cart() {
  const { bagItems, bagQuantity } = useStateContext()
  const total = bagItems.reduce((sum, b) => sum + (products.find((p) => p.id === b.id)?.price || 0) * b.quantity, 0)
  if (!bagItems.length) return (
    <Container className='page'><h1 className='page__title'>Your bag is empty</h1><Link to='/products' className='btn-solid'>Browse products</Link></Container>
  )
  return (
    <Container className='page cart'>
      <div>
        <h1 className='page__title'>Bag ({bagQuantity})</h1>
        {bagItems.map((item) => <BagItem key={item.id} {...item} data={products} />)}
      </div>
      <aside className='cart__summary'>
        <div className='d-flex justify-content-between'><span>Subtotal</span><strong>{formatCurrency(total)}</strong></div>
        <p className='muted small mb-0'>Demo store: checkout isn’t connected.</p>
      </aside>
    </Container>
  )
}
