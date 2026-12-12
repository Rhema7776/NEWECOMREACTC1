import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import formatCurrency from '../utils/formatCurrency'
import { useStateContext } from '../lib/ContextApi'
import { getProduct, getRelated } from '../data/catalog'
import ProductImage from '../components/ProductImage'
import ProductContainer from '../components/ProductContainer'

export default function ProductId() {
  const { productid } = useParams()
  const [index, setIndex] = useState(0)
  const { increaseBagQuantity } = useStateContext()
  const product = getProduct(productid)

  useEffect(() => { setIndex(0); window.scrollTo({ top: 0, behavior: 'smooth' }) }, [productid])

  if (!product) return <p className='empty-state'>We couldn’t find that product. <Link to='/products'>Browse all products</Link></p>
  const add = () => { increaseBagQuantity(product.id); toast.success(`${product.title} added to bag`) }

  return (
    <>
      <div className='pdp'>
        <div className='pdp__gallery'>
          <div className='pdp__thumbs'>
            {product.images.map((src, i) => (
              <button key={src} className={i === index ? 'thumb active' : 'thumb'} onClick={() => setIndex(i)} aria-label={`Show image ${i + 1}`}>
                <ProductImage key={src} src={src} fallback={product.fallbacks[i]} />
              </button>
            ))}
          </div>
          <ProductImage key={product.images[index]} className='pdp__main' src={product.images[index]} fallback={product.fallbacks[index]} alt={product.title} />
        </div>
        <div className='pdp__info'>
          <Link to={`/categories/${product.category.id}`} className='muted small'>{product.category.name}</Link>
          <h1>{product.title}</h1>
          <p className='pdp__price'>{formatCurrency(product.price)}</p>
          <p className='muted'>{product.description}</p>
          <button className='btn-solid w-100' onClick={add}>Add to bag</button>
        </div>
      </div>
      <section className='section'>
        <h2 className='section__title'>Similar items</h2>
        <div className='rail scrollBody'>
          {getRelated(product).map((p) => <div key={p.id} className='rail__item'><ProductContainer {...p} /></div>)}
        </div>
      </section>
    </>
  )
}
