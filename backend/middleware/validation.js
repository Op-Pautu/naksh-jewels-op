const validateCartItem = (req, res, next) => {
  const { productId, quantity } = req.body

  if (!productId) {
    return res.status(400).json({ error: "Product ID is required" })
  }

  if (!quantity || quantity < 1) {
    return res.status(400).json({ error: "Valid quantity is required" })
  }

  if (!Number.isInteger(quantity)) {
    return res.status(400).json({ error: "Quantity must be an integer" })
  }

  next()
}

module.exports = { validateCartItem }
