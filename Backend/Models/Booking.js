const mongoose=require('mongoose')

const bookingSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users"
    },
    technicianId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Technician'
    },
    category:String,
    date:String,
    startTime:String,
    endTime:String,
    status:{
        type:String,
        enum:["BOOKED","CANCELLED","EXPIRED"],
        default:"BOOKED"
    }
},{timestamps:true})

module.exports=mongoose.model("Booking_PRNV",bookingSchema)