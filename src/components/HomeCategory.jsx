import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { categories } from '../data/catalog'

export default function HomeCategory() {
  return (
    <Container as='section' className='section'>
      <h2 className='section__title'>Shop by category</h2>
      <div className='cat-row'>
        {categories.map((c) => (
          <Link key={c.id} to={`/categories/${c.id}`} className='cat-tile'>
            <img src={c.image} alt='' /><span>{c.name}</span>
          </Link>
        ))}
      </div>
    </Container>
  )
}
