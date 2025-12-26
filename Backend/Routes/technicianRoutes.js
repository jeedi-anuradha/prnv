const router=require('express').Router()
const auth=require('../Middleware/authMiddle')
const {getTechnician,createTechnicians}=require('../Controllers/technicianController')

router.get('/get/technician',auth,getTechnician)
router.post('/post/technician',auth,createTechnicians)

module.exports=router