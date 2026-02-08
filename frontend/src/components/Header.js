import React from "react"
import { useCart } from "../context/CartContext"
import "./Header.css"

const Header = ({ onCartClick }) => {
  const { getCartCount } = useCart()
  const cartCount = getCartCount()

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">Naksh Jewels</h1>
        <button className="cart-button" onClick={onCartClick}>
          <span className="cart-icon">🛒</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  )
}

export default Header
