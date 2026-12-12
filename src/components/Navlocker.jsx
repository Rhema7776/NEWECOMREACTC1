import { Link } from 'react-router-dom'
import { categories } from '../data/catalog'

export default function Navlocker({ setOpen }) {
  const close = () => setOpen(false)
  return (
    <div className='drawer-backdrop' onClick={close}>
      <nav className='drawer' onClick={(e) => e.stopPropagation()} aria-label='Menu'>
        <Link to='/products' onClick={close} className='drawer__main'>All products</Link>
        <p className='muted small mt-4'>Categories</p>
        {categories.map((c) => <Link key={c.id} to={`/categories/${c.id}`} onClick={close}>{c.name}</Link>)}
      </nav>
    </div>
  )
}
