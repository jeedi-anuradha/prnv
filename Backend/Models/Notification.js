const mongoose=require('mongoose')

const notificationSchema=new mongoose.Schema({
    technicianId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Technician"
    },
    message:String,
    isRead:{
        type:Boolean,
        default:false
    }
},{timestamps:true})

module.exports=mongoose.model('Notification_PRNV',notificationSchema)