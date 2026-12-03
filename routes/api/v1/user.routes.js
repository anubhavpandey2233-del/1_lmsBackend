const express=require("express")
const { register, login, generateNewTokens } = require("../../../controller/user.contoller")
const router=express.Router()

router.post('/register',register)
router.post('/login',login)
router.post('/generateNewTokens',generateNewTokens)


module.exports=router