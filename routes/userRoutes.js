const express = require("express")
const router = express.Router()
const { loginUser, registerUser, logoutUser } = require("../controller/userController.js")


router.get("/register", (req, res) => {
    res.render("register")
})

router.get("/login", (req, res) => {
    res.render("login")

})

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/logout", logoutUser)


module.exports = router