const router=require('express').Router()

const auth=require('../Middleware/authMiddle')
const {createBooking,cancelBooking,getBookingsByTechnician}=require('../Controllers/bookingController')


router.post('/booking',auth,createBooking)
router.delete('/cancel/:id',auth,cancelBooking)
router.get("/booking", auth, getBookingsByTechnician);



module.exports=router