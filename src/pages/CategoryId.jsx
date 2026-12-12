import { Link, useParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import { getCategory, getProductsByCategory } from '../data/catalog'

export default function CategoryId() {
  const { categoryid } = useParams()
  const category = getCategory(categoryid)
  if (!category) return <p className='empty-state'>That category doesn’t exist. <Link to='/products'>Browse all products</Link></p>
  return (<><h1 className='page__title'>{category.name}</h1><ProductGrid products={getProductsByCategory(categoryid)} /></>)
}
