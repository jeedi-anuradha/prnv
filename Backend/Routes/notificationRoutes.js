const router=require('express').Router()
const auth=require('../Middleware/authMiddle')
const {getTechnicianNotifications}=require('../Controllers/notificationController')

router.get('/notifications',auth,getTechnicianNotifications)

module.exports=router