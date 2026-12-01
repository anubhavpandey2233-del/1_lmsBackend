const express = require("express")
const { addCart, getAllCart, deleteCart } = require("../../../controller/cart.controller")

const router = express.Router()

router.use(express.json())

router.post("/addCart",addCart)
router.get("/getAllCart",getAllCart)
router.delete("/deleteCart/:_id",deleteCart)

module.exports = router