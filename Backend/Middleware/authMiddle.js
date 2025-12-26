// const express = require('express')
const jwt = require('jsonwebtoken')
require('dotenv').config()

const secret_key = process.env.SECRET_KEY
const userVerification =(req, res, next) => {
    try {
        const authHeader = req.headers['authorization']
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
           return res.status(401).json({ msg: "unathorised" })
        }
        const token = authHeader.split(' ')[1]

        const decoded = jwt.verify(token, secret_key)
        req.user = decoded
        next()
    } catch (error) {
        console.error(error.message)
        res.status(401).json({ msg: "Invalid or token expired" })
    }
}
module.exports = userVerification