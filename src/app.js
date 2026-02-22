const express = require("express")
const authRouter = require("./routes/auth.routes")
const cookieParser = require("cookie-parser")

const app = express()

// To read data from req.body
app.use(express.json())

// With this middleware server can read and write to the cookies in the browser
app.use(cookieParser())

app.use("/api/auth", authRouter)

module.exports = app