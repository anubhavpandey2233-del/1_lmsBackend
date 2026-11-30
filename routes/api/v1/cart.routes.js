const express = require("express")
const { addCart } = require("../../../controller/cart.controller")

const router = express.Router()

router.use(express.json())

router.post("/addCart",addCart)

module.exports = router