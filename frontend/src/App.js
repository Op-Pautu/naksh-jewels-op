import React from "react"
import { CartProvider } from "./context/CartContext"
import Header from "./components/Header"
import ProductList from "./components/ProductList"
import Cart from "./components/Cart"
import "./App.css"

const App = () => {
  const [showCart, setShowCart] = React.useState(false)

  return (
    <CartProvider>
      <div className="app">
        <Header onCartClick={() => setShowCart(!showCart)} />
        <main className="main-content">
          {showCart ? (
            <Cart onBack={() => setShowCart(false)} />
          ) : (
            <ProductList />
          )}
        </main>
      </div>
    </CartProvider>
  )
}

export default App
