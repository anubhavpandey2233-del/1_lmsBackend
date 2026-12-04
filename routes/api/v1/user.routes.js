const express=require("express")
const { register, login, generateNewTokens, logout, forgotPassword, verifyOtp, changePassword } = require("../../../controller/user.contoller")
const router=express.Router()

router.post('/register',register)
router.post('/login',login)
router.get('/generateNewTokens',generateNewTokens)

router.post('/logout',logout)
router.post('/forgotPassword',forgotPassword)
router.post('/verifyOtp',verifyOtp)

router.post('/changePassword',changePassword)


module.exports=router