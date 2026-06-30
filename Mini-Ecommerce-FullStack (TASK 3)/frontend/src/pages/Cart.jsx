import React, { useEffect, useState } from 'react'
import CartItem from '../components/CartItem'

export default function Cart({ onNavigate }) {
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchCart = () => {
    setLoading(true)
    fetch('http://localhost:5000/api/cart')
      .then(r => r.json())
      .then(data => {
        if (data.success) setCart(data.data)
        else setError('Invalid cart response')
      })
      .catch(() => setError('Failed to load cart'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchCart() }, [])

  const remove = id => {
    fetch(`http://localhost:5000/api/cart/${id}`, { method: 'DELETE' })
      .then(r => r.json())
      .then(data => { if (data.success) setCart(data.data) })
  }

  const update = (id, qty) => {
    fetch(`http://localhost:5000/api/cart/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity: qty })
    })
      .then(r => r.json())
      .then(data => { if (data.success) setCart(data.data) })
  }

  const total = cart.reduce((s, i) => s + i.product.price * i.quantity, 0)

  if (loading) return <p>Loading cart...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 && <p>Your cart is empty.</p>}
      {cart.map(item => (
        <CartItem key={item.id} item={item} onRemove={remove} onUpdate={update} />
      ))}
      <div className="cart-footer">
        <h3>Total: ${total.toFixed(2)}</h3>
        <button disabled={cart.length===0} onClick={() => onNavigate('checkout')}>Checkout</button>
      </div>
    </div>
  )
}
