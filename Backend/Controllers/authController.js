const bcrypt = require('bcrypt')
const jwt=require('jsonwebtoken')
require('dotenv').config()
const Users = require('../Models/User')

const secret_key=process.env.SECRET_KEY
exports.getUser = async (req, res) => {
    try {
        const users = await Users.find() || []
        res.status(200).json({ msg: "users founded", users: users })
    } catch (error) {
        console.error(error.message)
        res.status(500).json({ msg: 'server error' })
    }
}

exports.createUser = async (req, res) => {
    try {
        let { name, email, password, role, preferredCategories } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({ msg: "all fields are required" })
        }

        if (password.length < 6) {
            return res.status(400).json({
                msg: "Password must be at least 6 characters long"
            })
        }

        const exstingUser = await Users.findOne({ email })
        if (exstingUser) {
            return res.status(409).json({ msg: "user already existed" })
        }

        if(role){
            role=role.toUpperCase()
        }
        const hashedPass = await bcrypt.hash(password, 5)

        const newUser = await new Users({ name, email, password: hashedPass, role, preferredCategories })
        const saveUser = await newUser.save()
        res.status(201).json({ msg: "user saved successfully", user: saveUser })
    } catch (error) {
        console.error(error.message)
        res.status(500).json({ msg: error.message })
    }
}

exports.userLogin = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ msg: "email and password required" })
        }

        const user = await Users.findOne({ email })
        if (!user) {
            res.status(401).json({ msg: "Invalid email or password" })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            res.status(401).json({ msg: " Password is incorrect" })
        }
        const token = jwt.sign({ userId: user._id, name: user.name,role:user.role }, secret_key, { expiresIn: "1d" })

        res.status(200).json({ msg: " Logged in successfully", token, user: { id: user._id, name: user.name, email: user.email,role:user.role } })
    } catch (error) {
        console.error(error.message)
        res.status(500).json({ msg:error.message })
    }
}