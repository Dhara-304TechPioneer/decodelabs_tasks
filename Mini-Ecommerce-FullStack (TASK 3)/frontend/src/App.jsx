import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Home from './pages/Home'

function App() {
  const [route, setRoute] = useState('home')
  const [cartCount, setCartCount] = useState(0)

  const refreshCartCount = () => {
    fetch('http://localhost:5000/api/cart')
      .then(r => r.json())
      .then(data => {
        if (data.success) setCartCount(data.data.reduce((s, i) => s + i.quantity, 0))
      })
      .catch(() => {})
  }

  useEffect(() => {
    // fetch cart count
    refreshCartCount()
  }, [route])

  return (
    <div>
      <Navbar onNavigate={setRoute} cartCount={cartCount} />
      <main className="container">
        {route === 'home' && <Home onNavigate={setRoute} />}
        {route === 'products' && <Products onCartUpdate={refreshCartCount} />}
        {route === 'cart' && <Cart onNavigate={setRoute} />}
        {route === 'checkout' && <Checkout onNavigate={setRoute} />}
      </main>
    </div>
  )
}

export default App
