require("dotenv").config()
const express = require("express")
const cors = require("cors")
const productsRouter = require("./routes/products")
const cartRouter = require("./routes/cart")
const errorHandler = require("./middleware/errorHandler")

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.json({ message: "Naksh Jewels API" })
})

app.use("/products", productsRouter)
app.use("/cart", cartRouter)

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
