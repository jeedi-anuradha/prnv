const Technician=require('../Models/Technician')

exports.getTechnician=async(req,res)=>{
    try {
        const { category } = req.query;

    let filter = {};

    if (category) {
      filter.category = { $in: category.split(",") };
    }
    const technicians = await Technician.find(filter);

    res.status(200).json(technicians);
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

exports.createTechnicians=async(req,res)=>{
    try {
        const {name,email,category}=req.body
        if(!name || !email || !category){
            return res.status(400).json({msg:"All fields are required"})
        }

        const exists=await Technician.findOne({email})
        if(exists){
            return res.status(401).json({msg:"Technician already exists"})
        }
        const newTechnician=await Technician.create({name,email,category})
        res.status(201).json(newTechnician)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}