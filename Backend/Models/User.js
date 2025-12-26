const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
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
    password:{
        type:String,
        required:true,
        minlength: [6, "Password must be at least 6 characters long"],
        match: [/^.{6,}$/, "Password must be at least 6 characters"]
    },
    role:{
        type:String,
        enum:["USER","TECHNICIAN"],
        default:"USER"
    },
    preferredCategories:[String]
},{timestamps:true})
module.exports=mongoose.model('Users_PRNV',userSchema)