import { useRef } from 'react'
import { Container } from 'react-bootstrap'
import { AiOutlineArrowLeft, AiOutlineArrowRight } from 'react-icons/ai'
import ProductContainer from './ProductContainer'

export default function FeatureProducts({ data }) {
  const ref = useRef()
  const featured = data.filter((p) => p.featured)
  const scroll = (x) => ref.current?.scrollBy({ left: x, behavior: 'smooth' })
  return (
    <Container as='section' className='section'>
      <div className='d-flex justify-content-between align-items-end'>
        <h2 className='section__title'>Featured</h2>
        <div className='d-none d-md-flex gap-2'>
          <button className='icon-btn' aria-label='Scroll left' onClick={() => scroll(-400)}><AiOutlineArrowLeft /></button>
          <button className='icon-btn' aria-label='Scroll right' onClick={() => scroll(400)}><AiOutlineArrowRight /></button>
        </div>
      </div>
      <div ref={ref} className='rail scrollBody'>
        {featured.map((p) => <div key={p.id} className='rail__item'><ProductContainer {...p} /></div>)}
      </div>
    </Container>
  )
}
