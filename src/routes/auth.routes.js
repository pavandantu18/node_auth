const express = require("express")
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const authRouter = express.Router()
const crypto = require("crypto")

authRouter.post("/register", async (req,res) => {
    const {email, name, password} = req.body

    // Step 0: Check if users already exists
    const isUserAlreadyExists = await userModel.findOne({email})
    if(isUserAlreadyExists) {
        return res.status(409).json({
            message: "User already exists with this email address"
        })
    }

    // Hash Password
    const hash = crypto.createHash("md5").update(password).digest("hex")

    // Step 1: Save user to the database
    const user = await userModel.create({
        email, password: hash, name
    })

    // Step 2: Create a token
    const token = jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET
    )

    res.cookie("jwt_token",token)

    res.status(201).json({
        message: "user registered",
        user,
        token
    })

})

authRouter.post("/protected", (req,res) => {
    console.log(req.cookies);
    res.status(200).json({
        message: "This is a protected route"
    })
})

// controller
authRouter.post("/login", async (req,res) => {
    const {email, password} = req.body

    const user = await userModel.findOne({email})
    console.log(user)

    if(!user) {
        return res.status(404).json({
            message: "User not found with this email address"
        })
    }

    const isPasswordMatched = user.password === crypto.createHash("md5").update(password).digest("hex")
    if(!isPasswordMatched) {
        return res.status(401).json({
            message: "Invalid password"
        })
    }

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET)

    res.cookie("jwt_token",token)

     res.status(200).json({
        message: "User logged in",
        user
    })
})

module.exports = authRouter