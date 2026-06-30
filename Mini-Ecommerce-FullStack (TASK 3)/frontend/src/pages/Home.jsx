import React from 'react'

export default function Home({ onNavigate }) {
  return (
    <div className="home">
      <h1>Welcome to MiniShop</h1>
      <p>Simple mini e-commerce demo built with React + Express.</p>
      <button onClick={() => onNavigate('products')}>Browse Products</button>
    </div>
  )
}
