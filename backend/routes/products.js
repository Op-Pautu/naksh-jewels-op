const express = require("express")
const router = express.Router()
const products = require("../data/products")

router.get("/", (req, res) => {
  try {
    res.json({ success: true, data: products })
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" })
  }
})

router.get("/:id", (req, res) => {
  try {
    const product = products.find((p) => p.id === parseInt(req.params.id))

    if (!product) {
      return res.status(404).json({ error: "Product not found" })
    }

    res.json({ success: true, data: product })
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" })
  }
})

module.exports = router
