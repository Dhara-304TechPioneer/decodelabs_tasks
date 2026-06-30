import React from 'react'

export default function Navbar({ onNavigate, cartCount = 0 }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="logo" onClick={() => onNavigate('home')}>MiniShop</div>
        <button className="link" onClick={() => onNavigate('home')}>Home</button>
        <button className="link" onClick={() => onNavigate('products')}>Products</button>
      </div>
      <div className="nav-right">
        <button className="cart-btn" onClick={() => onNavigate('cart')}>Cart ({cartCount})</button>
      </div>
    </nav>
  )
}
