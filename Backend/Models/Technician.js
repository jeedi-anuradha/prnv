const mongoose=require("mongoose")


const technicianSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        reuired:true,
        unique:true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/]
    },
    category:{
        type:String,
        enum:['cat 1','cat 2','cat 3']
    }
},{timestamps:true})

module.exports=mongoose.model('Technician_PRNV',technicianSchema)