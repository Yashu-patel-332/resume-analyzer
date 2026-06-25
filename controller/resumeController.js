const resumeModel = require("../model/resume.js")
const fs = require("fs")
const pdfParse = require("pdf-parse")

const skills = [
    "javascript",
    "node.js",
    "express.js",
    "mongoDB",
    "react",
    "python",
    "java",
    "html",
    "css",
    "sql"
]

exports.uploadResume = async (req, res) => {
    try {
        // Logic for uploading resume
        if (!req.file) {
            return res.send("No file uploaded. Please upload a valid file.")
        }

        const dataBuffer = fs.readFileSync(req.file.path);
        const pdfData = await pdfParse(dataBuffer);
        console.log(pdfData.text);

        const Text = pdfData.text.toLowerCase();
        const matchedSkills = [];
        const missingSkills = [];

        skills.forEach(skill => {
            if (Text.includes(skill)) {
                matchedSkills.push(skill);
            } else {
                missingSkills.push(skill);
            }
        });

        const atsScore = Math.round((matchedSkills.length / skills.length) * 100);

        const resume = await resumeModel.create({
            filename: req.file.filename,
            originalName: req.file.originalname,
            matchedSkills,
            missingSkills,
            atsScore,
            user: req.user.id
        });

        res.redirect("/result")
    } catch (error) {
        res.send(error.message)
    }
};

exports.resultPage = async (req, res) => {
    try {
        const resume = await resumeModel.findOne({ user: req.user.id }).sort({ createdAt: -1 });
        let suggestions = []
        if (resume.atsScore < 50) {
            suggestions.push(
                "add more technical skills"
            )
            suggestions.push(
                "include projects in your resume"
            )
            suggestions.push(
                "Add certifications"
            )
        } else if (resume.atsScore < 75) {
            suggestions.push(
                "Add more keywords related to the job description"
            )
            suggestions.push(
                "Improve the formatting and layout of your resume"
            )

        } else {
            suggestions.push(
                "Your resume looks good!"
            )
        }

        res.render("result", { resume, suggestions });
    } catch (error) {
        res.send(error.message);
    }
};

exports.deleteResume = async (req, res) => {
    try {
        const resume = await resumeModel.findByIdAndDelete(req.params.id);
        if (!resume) {
            return res.status(404).send("Resume not found.");
        }
        res.redirect("/dashboard");
    } catch (error) {
        res.send(error.message);
    }
};