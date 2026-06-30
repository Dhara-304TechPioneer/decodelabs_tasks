import React from 'react'

export default function CartItem({ item, onRemove, onUpdate }) {
  return (
    <div className="cart-item">
      <img src={item.product.image} alt={item.product.name} />
      <div className="cart-details">
        <h4>{item.product.name}</h4>
        <p>${item.product.price.toFixed(2)}</p>
        <div className="qty">
          <button onClick={() => onUpdate(item.id, item.quantity - 1)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => onUpdate(item.id, item.quantity + 1)}>+</button>
        </div>
      </div>
      <div>
        <button className="remove" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  )
}
