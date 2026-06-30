import React, { useState } from 'react'

export default function Checkout({ onNavigate }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const submit = e => {
    e.preventDefault()
    setLoading(true)
    fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, address })
    })
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          setMessage('Order placed!')
        } else setMessage('Failed to place order')
      })
      .catch(() => setMessage('Server error'))
      .finally(() => setLoading(false))
  }

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      {message && <p>{message}</p>}
      <form onSubmit={submit} className="checkout-form">
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} required />
        <label>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label>Address</label>
        <textarea value={address} onChange={e => setAddress(e.target.value)} required />
        <button type="submit" disabled={loading}>{loading ? 'Placing...' : 'Place Order'}</button>
      </form>
      <button onClick={() => onNavigate('products')}>Back to products</button>
    </div>
  )
}
