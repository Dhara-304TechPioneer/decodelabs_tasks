import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

export default function Products({ onCartUpdate }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    setLoading(true)
    fetch('http://localhost:5000/api/products')
      .then(r => r.json())
      .then(data => {
        if (data.success) setProducts(data.data)
        else setError('Invalid response')
      })
      .catch(err => setError('Failed to load products'))
      .finally(() => setLoading(false))
  }, [])

  const categories = Array.from(new Set(products.map(p => p.category)))

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) &&
    (category ? p.category === category : true)
  )

  const addToCart = id => {
    fetch('http://localhost:5000/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: id, quantity: 1 })
    })
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          alert('Added to cart')
          onCartUpdate && onCartUpdate()
        } else alert('Failed to add')
      })
      .catch(() => alert('API error'))
  }

  if (loading) return <p>Loading products...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <div className="toolbar">
        <input placeholder="Search" value={query} onChange={e => setQuery(e.target.value)} />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="grid">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} onAdd={addToCart} />
        ))}
      </div>
      {filtered.length === 0 && <p>No products match.</p>}
    </div>
  )
}
