import { Container } from 'react-bootstrap'
import { Outlet, useLocation } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import { products } from '../data/catalog'

export default function Products() {
  const { pathname } = useLocation()
  return (
    <Container className='page'>
      {pathname.replace(/\/$/, '') === '/products'
        ? (<><h1 className='page__title'>All products</h1><ProductGrid products={products} /></>)
        : <Outlet />}
    </Container>
  )
}
