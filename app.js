const express = require("express")
const mongoose = require("mongoose")
const session = require("express-session")
const dotenv = require("dotenv")
const cookieParser = require("cookie-parser")
const path = require("path")
const connectDB = require("./database/db.js")
const dns = require("dns")

dns.setServers(["1.1.1.1", "8.8.8.8"])

require("dotenv").config()

const app = express()
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")))
app.use(express.static("public"));




app.get("/", (req, res) => {
    res.render("index")
})

app.use("/", require("./routes/userRoutes.js"))
app.use("/", require("./routes/resume.js"))

app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`)
    connectDB()
})
