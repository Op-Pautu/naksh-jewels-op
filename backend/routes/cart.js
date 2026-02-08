const express = require("express")
const router = express.Router()
const { validateCartItem } = require("../middleware/validation")
const products = require("../data/products")

let cart = []

router.post("/", validateCartItem, (req, res) => {
  try {
    const { productId, quantity } = req.body

    const product = products.find((p) => p.id === productId)
    if (!product) {
      return res.status(404).json({ error: "Product not found" })
    }

    const existingItem = cart.find((item) => item.productId === productId)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.push({ productId, quantity, product })
    }

    res.status(201).json({
      success: true,
      message: "Item added to cart",
      cart,
    })
  } catch (error) {
    res.status(500).json({ error: "Failed to add item to cart" })
  }
})

router.get("/", (req, res) => {
  try {
    res.json({ success: true, data: cart })
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch cart" })
  }
})

module.exports = router
