import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useStateContext } from '../lib/ContextApi'
import BagItem from '../components/BagItem'
import formatCurrency from '../utils/formatCurrency'
import { products } from '../data/catalog'

export default function Cart() {
  const { bagItems, bagQuantity } = useStateContext()

  const total = bagItems.reduce(
    (sum, bagItem) =>
      sum +
      (products.find((p) => p.id === bagItem.id)?.price || 0) *
        bagItem.quantity,
    0
  )

  if (!bagItems.length) {
    return (
      <Container className='page'>
        <h1 className='page__title'>Your bag is empty</h1>
        <p className='muted mb-4'>
          Looks like you haven't added anything to your bag yet.
        </p>
        <Link to='/products' className='btn-solid'>
          Browse products
        </Link>
      </Container>
    )
  }

  return (
    <Container className='page cart'>
      <div>
        <p className='checkout-eyebrow'>YOUR SELECTION</p>
        <h1 className='page__title'>Shopping bag ({bagQuantity})</h1>

        {bagItems.map((item) => (
          <BagItem key={item.id} {...item} data={products} />
        ))}

        <Link to='/products' className='checkout-continue'>
          Continue shopping
        </Link>
      </div>

      <aside className='cart__summary'>
        <p className='checkout-eyebrow'>ORDER SUMMARY</p>

        <div className='d-flex justify-content-between'>
          <span>Items ({bagQuantity})</span>
          <strong>{formatCurrency(total)}</strong>
        </div>

        <div className='d-flex justify-content-between'>
          <span className='muted'>Delivery</span>
          <span className='muted'>Calculated at checkout</span>
        </div>

        <div className='checkout-summary-total'>
          <span>Subtotal</span>
          <strong>{formatCurrency(total)}</strong>
        </div>

        <p className='muted small mb-1'>
          This is a demonstration store. No payment will be collected.
        </p>

        <Link to='/checkout' className='btn-solid text-center'>
          Proceed to checkout
        </Link>

        <div className='checkout-secure-note'>
          <span aria-hidden='true'>✓</span>
          Demonstration checkout · No real payment
        </div>
      </aside>
    </Container>
  )
}