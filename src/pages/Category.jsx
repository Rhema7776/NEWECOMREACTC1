import { Container } from 'react-bootstrap'
import { NavLink, Outlet, useParams } from 'react-router-dom'
import { categories } from '../data/catalog'

export default function Category() {
  const { categoryid } = useParams()
  return (
    <Container className='page'>
      <nav className='chips' aria-label='Categories'>
        {categories.map((c) => <NavLink key={c.id} to={`/categories/${c.id}`} className='chip'>{c.name}</NavLink>)}
      </nav>
      {categoryid ? <Outlet /> : <p className='empty-state'>Choose a category above.</p>}
    </Container>
  )
}
