const router=require('express').Router()
const {createUser,getUser,userLogin}=require('../Controllers/authController')

router.get('/',getUser)
router.post('/users',createUser)
router.post('/users/login',userLogin)

module.exports=router