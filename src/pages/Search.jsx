import { Container } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'
import { AiOutlineClose } from 'react-icons/ai'
import ProductGrid from '../components/ProductGrid'
import { searchProducts } from '../data/catalog'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const query = params.get('name') || ''
  const setQuery = (v) => setParams(v ? { name: v } : {}, { replace: true })
  const results = searchProducts(query)
  return (
    <Container className='page'>
      <div className='search-box'>
        <input id='search' type='search' autoFocus placeholder='Search products or categories' value={query} onChange={(e) => setQuery(e.target.value)} aria-label='Search products' />
        {query && <button className='icon-btn' aria-label='Clear search' onClick={() => setQuery('')}><AiOutlineClose /></button>}
      </div>
      {query
        ? (<><p className='muted'>{results.length} {results.length === 1 ? 'result' : 'results'} for “{query}”</p><ProductGrid products={results} empty='Try another word, like “watch” or “shoes”.' /></>)
        : <p className='empty-state'>Start typing to find products.</p>}
    </Container>
  )
}
