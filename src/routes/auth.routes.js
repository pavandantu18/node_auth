const express = require("express")
const userModel = require("../models/user.model")

const authRouter = express.Router()

authRouter.post("/register", async (req,res) => {
    const {email, name, password} = req.body

    // Step 0: Check if users already exists
    const isUserAlreadyExists = await userModel.findOne({email})
    if(isUserAlreadyExists) {
        return res.status(409).json({
            message: "User already exists with this email address"
        })
    }

    // Step 1: Save user to the database
    const user = await userModel.create({
        email, password, name
    })

    res.status(201).json({
        message: "user registered",
        user
    })

})

module.exports = authRouter