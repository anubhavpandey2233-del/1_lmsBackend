const express=require("express")
const { register, login, generateNewTokens, logout } = require("../../../controller/user.contoller")
const router=express.Router()

router.post('/register',register)
router.post('/login',login)
router.get('/generateNewTokens',generateNewTokens)

router.post('/logout',logout)


module.exports=router