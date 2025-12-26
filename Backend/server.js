const express=require('express')
const cors=require('cors')
require('dotenv').config()
const mongoose=require('mongoose')

const authRoutes=require('./Routes/authRoutes')
const bookingRoutes=require('./Routes/bookingRoute')
const technicianRoutes=require('./Routes/technicianRoutes')
const notificationRoutes=require('./Routes/notificationRoutes')



const port=process.env.PORT
const URI=process.env.MONGO_URI
mongoose.connect(URI).then(()=>console.log("Database connected")).catch(err=>console.log(err.message))
const app=express()


app.use(express.json())
app.use(cors())
app.use('/',bookingRoutes)
app.use('/',authRoutes)
app.use('/',technicianRoutes)
app.use('/',notificationRoutes)

app.listen(port,()=>{
    console.log(`server runnin on port http://localhost:${port}`)
})