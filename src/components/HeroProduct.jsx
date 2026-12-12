import { Link } from 'react-router-dom'
import ProductImage from './ProductImage'

export default function HeroProduct({ data }) {
  const lead = data.find((p) => p.featured)
  return (
    <section className='hero'>
      <div className='hero__text'>
        <p className='muted'>New season</p>
        <h1>Considered pieces for everyday use.</h1>
        <p className='hero__lede'>Clothing, sound and objects for the home, chosen to last.</p>
        <div className='d-flex gap-3 flex-wrap'>
          <Link to='/products' className='btn-solid'>Shop all products</Link>
          {lead && <Link to={`/products/${lead.id}`} className='btn-line'>View {lead.title}</Link>}
        </div>
      </div>
      {lead && <Link to={`/products/${lead.id}`} className='hero__img'><ProductImage src={lead.images[0]} fallback={lead.fallbacks[2]} alt={lead.title} /></Link>}
    </section>
  )
}
