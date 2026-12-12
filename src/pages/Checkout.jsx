import { useState } from 'react'
import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useStateContext } from '../lib/ContextApi'
import { products } from '../data/catalog'
import formatCurrency from '../utils/formatCurrency'
import './Checkout.css'

const banks = [
  'Access Bank',
  'First Bank',
  'Guaranty Trust Bank',
  'United Bank for Africa',
  'Zenith Bank',
]

export default function Checkout() {
  const { bagItems, bagQuantity } = useStateContext()

  const [paymentMethod, setPaymentMethod] = useState('bank')
  const [bank, setBank] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [accountName, setAccountName] = useState('')
  const [verificationMessage, setVerificationMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const orderItems = bagItems
    .map((bagItem) => {
      const product = products.find((p) => p.id === bagItem.id)
      return product ? { ...product, quantity: bagItem.quantity } : null
    })
    .filter(Boolean)

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const verifyDemoAccount = () => {
    setAccountName('')
    setVerificationMessage('')

    if (!bank) {
      setVerificationMessage('Please select a bank first.')
      return
    }

    if (accountNumber !== '0000000000') {
      setVerificationMessage(
        'For this demonstration, use the sample account number shown below.'
      )
      return
    }

    setAccountName('DEMO CUSTOMER')
    setVerificationMessage(
      'Demo verification successful. This is sample information only.'
    )
  }

    const handleSubmit = (event) => {
    event.preventDefault()

    if (paymentMethod === 'bank' && !accountName) {
        setVerificationMessage(
        'Please complete the sample account verification before continuing.'
        )
        return
    }

    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    }

  if (!orderItems.length) {
    return (
      <Container className='page checkout-page'>
        <p className='checkout-eyebrow'>CHECKOUT</p>
        <h1 className='page__title'>Your bag is empty</h1>
        <p className='muted'>
          Add some products to your bag before proceeding.
        </p>
        <Link to='/products' className='btn-solid'>
          Browse products
        </Link>
      </Container>
    )
  }

  if (submitted) {
    return (
      <Container className='page checkout-page'>
        <div className='checkout-complete'>
          <div className='checkout-complete__icon'>✓</div>
          <p className='checkout-eyebrow'>DEMO CHECKOUT</p>
          <h1>Thank you for exploring.</h1>
          <p>
            The developer has disabled payment for now. Hope you enjoyed
            inspecting our site!
          </p>
          <p className='muted small'>
            No payment was made and no order has been submitted for fulfilment.
          </p>
          <Link to='/products' className='btn-solid'>
            Continue shopping
          </Link>
        </div>
      </Container>
    )
  }

  return (
    <Container className='page checkout-page'>
      <div className='checkout-heading'>
        <div>
          <p className='checkout-eyebrow'>ALMOST THERE</p>
          <h1 className='page__title'>Checkout</h1>
          <p className='muted'>
            Complete the details below to review your demonstration order.
          </p>
        </div>

        <Link to='/cart' className='checkout-back'>
          ← Back to bag
        </Link>
      </div>

      <form className='checkout-layout' onSubmit={handleSubmit}>
        <div className='checkout-form'>
          <section className='checkout-section'>
            <div className='checkout-section__heading'>
              <span>01</span>
              <div>
                <h2>Contact information</h2>
                <p>How can we reach you?</p>
              </div>
            </div>

            <div className='checkout-fields'>
              <label className='checkout-field checkout-field--full'>
                Email address
                <input
                  type='email'
                  name='email'
                  placeholder='you@example.com'
                  autoComplete='email'
                  required
                />
              </label>

              <label className='checkout-field checkout-field--full'>
                Phone number
                <input
                  type='tel'
                  name='phone'
                  placeholder='e.g. 08012345678'
                  autoComplete='tel'
                  required
                />
              </label>
            </div>
          </section>

          <section className='checkout-section'>
            <div className='checkout-section__heading'>
              <span>02</span>
              <div>
                <h2>Delivery address</h2>
                <p>Where should your order be delivered?</p>
              </div>
            </div>

            <div className='checkout-fields'>
              <label className='checkout-field checkout-field--full'>
                Full name
                <input
                  type='text'
                  name='fullName'
                  placeholder='Enter your full name'
                  autoComplete='name'
                  required
                />
              </label>

              <label className='checkout-field checkout-field--full'>
                Street address
                <input
                  type='text'
                  name='address'
                  placeholder='House number and street'
                  autoComplete='street-address'
                  required
                />
              </label>

              <label className='checkout-field'>
                City
                <input
                  type='text'
                  name='city'
                  placeholder='City'
                  autoComplete='address-level2'
                  required
                />
              </label>

              <label className='checkout-field'>
                State
                <input
                  type='text'
                  name='state'
                  placeholder='State'
                  autoComplete='address-level1'
                  required
                />
              </label>

              <label className='checkout-field checkout-field--full'>
                Delivery note <span className='muted'>(optional)</span>
                <textarea
                  name='deliveryNote'
                  rows='3'
                  placeholder='Any directions or additional information?'
                />
              </label>
            </div>
          </section>

          <section className='checkout-section'>
            <div className='checkout-section__heading'>
              <span>03</span>
              <div>
                <h2>Payment method</h2>
                <p>Choose a demonstration payment option.</p>
              </div>
            </div>

            <div className='checkout-payment-options'>
              <label className={`checkout-payment-option ${paymentMethod === 'bank' ? 'selected' : ''}`}>
                <input
                  type='radio'
                  name='payment'
                  value='bank'
                  checked={paymentMethod === 'bank'}
                  onChange={() => setPaymentMethod('bank')}
                />
                <span>
                  <strong>Bank transfer</strong>
                  <small>Simulated account verification</small>
                </span>
                <span className='checkout-coming-soon'>Demo</span>
              </label>

              <label className={`checkout-payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                <input
                  type='radio'
                  name='payment'
                  value='card'
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                />
                <span>
                  <strong>Card payment</strong>
                  <small>Payment gateway not connected</small>
                </span>
                <span className='checkout-coming-soon'>Disabled</span>
              </label>
            </div>

            {paymentMethod === 'bank' && (
              <div className='checkout-bank-demo'>
                <div className='checkout-demo-warning'>
                  <strong>Demo account verification only</strong>
                  <p>
                    Do not enter your real bank details. Use the sample
                    account number below. Nothing is sent to a bank or
                    payment provider.
                  </p>
                </div>

                <label className='checkout-field'>
                  Select bank
                  <select
                    value={bank}
                    onChange={(event) => {
                      setBank(event.target.value)
                      setAccountName('')
                      setVerificationMessage('')
                    }}
                    required
                  >
                    <option value=''>Choose a bank</option>
                    {banks.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className='checkout-field'>
                  Sample account number
                  <input
                    type='text'
                    inputMode='numeric'
                    maxLength='10'
                    value={accountNumber}
                    onChange={(event) => {
                      setAccountNumber(
                        event.target.value.replace(/\D/g, '').slice(0, 10)
                      )
                      setAccountName('')
                      setVerificationMessage('')
                    }}
                    placeholder='0000000000'
                  />
                </label>

                <p className='checkout-sample-hint'>
                  Sample number: <strong>0000000000</strong>
                </p>

                <button
                  type='button'
                  className='btn-line checkout-verify-button'
                  onClick={verifyDemoAccount}
                >
                  Verify demo account
                </button>

                {verificationMessage && (
                  <p
                    className={`checkout-verification-message ${accountName ? 'success' : ''}`}
                    role='status'
                  >
                    {verificationMessage}
                  </p>
                )}

                {accountName && (
                  <div className='checkout-account-result'>
                    <span>Account name</span>
                    <strong>{accountName}</strong>
                    <span>{bank}</span>
                  </div>
                )}
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className='checkout-demo-warning'>
                <strong>Card payment is disabled</strong>
                <p>
                  No card details are required or accepted in this
                  demonstration.
                </p>
              </div>
            )}
          </section>

          <div className='checkout-submit-area'>
            <p className='muted small'>
              Submitting this form only displays a demonstration message.
              It does not place a real order or initiate payment.
            </p>
            <button type='submit' className='btn-solid checkout-submit'>
              Review demonstration checkout
            </button>
          </div>
        </div>

        <aside className='checkout-order'>
          <p className='checkout-eyebrow'>YOUR ORDER</p>
          <h2>Order summary</h2>

          <div className='checkout-order-items'>
            {orderItems.map((item) => (
              <div className='checkout-order-item' key={item.id}>
                <div className='checkout-order-item__image'>
                  <img src={item.images[0]} alt={item.title} />
                  <span>{item.quantity}</span>
                </div>
                <div className='checkout-order-item__details'>
                  <strong>{item.title}</strong>
                  <span className='muted small'>
                    {formatCurrency(item.price)} each
                  </span>
                </div>
                <strong className='checkout-order-item__price'>
                  {formatCurrency(item.price * item.quantity)}
                </strong>
              </div>
            ))}
          </div>

          <div className='checkout-order-total'>
            <div>
              <span>Items ({bagQuantity})</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div>
              <span>Delivery</span>
              <span className='muted'>Not charged</span>
            </div>
            <div className='checkout-grand-total'>
              <strong>Total</strong>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>
          </div>

          <div className='checkout-order-note'>
            This is a portfolio demonstration. No payment or delivery
            transaction will take place.
          </div>
        </aside>
      </form>
    </Container>
  )
}