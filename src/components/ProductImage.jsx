// Shows a real photo if present in public/images/products, otherwise the placeholder tile.
export default function ProductImage({ src, fallback, alt = '', ...rest }) {
  return (
    <img src={src} alt={alt} {...rest}
      onError={(e) => { if (fallback && !e.currentTarget.src.endsWith(fallback)) e.currentTarget.src = fallback }} />
  )
}
