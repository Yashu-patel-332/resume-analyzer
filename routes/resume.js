const express = require("express")
const resumeModel = require("../model/resume.js")
const router = express.Router()
const auth = require("../middleware/auth.js")
const upload = require("../middleware/upload.js")
const { uploadResume, resultPage, deleteResume } = require("../controller/resumeController.js")

router.get("/dashboard", auth, async (req, res) => {
    const resumes = await resumeModel.find({ user: req.session.user._id }).sort({ createdAt: -1 });
    res.render("dashboard", { user: req.session.user, resumes });
})

router.get("/upload-resume", auth, (req, res) => {
    res.render("upload-resume", { user: req.session.user })
})

router.post("/upload-resume", auth, upload.single("resume"), uploadResume)

router.get("/result", auth, resultPage)
router.get("/delete-resume/:id", auth, deleteResume)

module.exports = router;