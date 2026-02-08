import React from "react"
import { useCart } from "../context/CartContext"
import "./Cart.css"

const Cart = ({ onBack }) => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart()

  const handleQuantityChange = (productId, newQuantity) => {
    const quantity = parseInt(newQuantity)
    if (quantity > 0) {
      updateQuantity(productId, quantity)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-header">
          <button className="back-button" onClick={onBack}>
            ← Back to Products
          </button>
          <h2>Shopping Cart</h2>
        </div>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button className="continue-shopping" onClick={onBack}>
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <button className="back-button" onClick={onBack}>
          ← Back to Products
        </button>
        <h2>Shopping Cart ({cart.length} items)</h2>
      </div>

      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-image" />

            <div className="cart-item-details">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-price">₹{item.price.toLocaleString()}</p>
            </div>

            <div className="cart-item-actions">
              <div className="quantity-control">
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    handleQuantityChange(item.id, e.target.value)
                  }
                  className="quantity-input"
                  min="1"
                />
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>

            <div className="cart-item-total">
              ₹{(item.price * item.quantity).toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span className="summary-value">
            ₹{getCartTotal().toLocaleString()}
          </span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span className="summary-value">
            ₹{getCartTotal().toLocaleString()}
          </span>
        </div>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  )
}

export default Cart
