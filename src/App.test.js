import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

const go = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
beforeEach(() => localStorage.clear())

test('home renders hero and categories with no errors', () => {
  go('/'); expect(screen.getByText(/Considered pieces/)).toBeInTheDocument()
  expect(screen.getByText('Shop by category')).toBeInTheDocument()
})
test('catalogue lists all 12 products', () => {
  go('/products'); expect(screen.getAllByRole('link', { name: /\$/ }).length).toBe(12)
})
test('category page filters', () => {
  go('/categories/3'); expect(screen.getByText('Field Chronograph')).toBeInTheDocument()
  expect(screen.queryByText('Linen Overshirt')).toBeNull()
})
test('unknown product shows a helpful message', () => {
  go('/products/999'); expect(screen.getByText(/couldn’t find that product/)).toBeInTheDocument()
})
test('search finds by name and category', () => {
  go('/search?name=watch'); expect(screen.getByText(/2 results/)).toBeInTheDocument()
})
test('cart: add, change quantity, total, remove, persist', () => {
  const { unmount } = go('/products/4')
  fireEvent.click(screen.getByText('Add to bag')); fireEvent.click(screen.getByText('Add to bag'))
  expect(JSON.parse(localStorage.getItem('updatedBag'))).toEqual([{ id: 4, quantity: 2 }])
  unmount(); const r = go('/cart')
  expect(screen.getByText('Bag (2)')).toBeInTheDocument()
  expect(screen.getAllByText('$298.00').length).toBeGreaterThan(0)
  fireEvent.click(screen.getByLabelText('Decrease quantity'))
  expect(screen.getByText('Bag (1)')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Remove'))
  expect(screen.getByText('Your bag is empty')).toBeInTheDocument()
  r.unmount()
})
test('menu opens and closes via Navlocker props', () => {
  go('/'); fireEvent.click(screen.getByRole('button', { name: /menu/i })); expect(screen.getByRole('navigation', { name: 'Menu' })).toBeInTheDocument()
  fireEvent.click(screen.getByText('All products'))
  expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull()
})
