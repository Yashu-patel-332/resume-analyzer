const mongoose = require("mongoose")

const resumeSchema = new mongoose.Schema({

    fullName: {
        type: String,
        require: true
    },

    originalName: {
        type: String,
        require: true
    },
    atsScore: Number,
    matchedSkills: [String],
    missingSkills: [String],

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
},
    {
        timestamps: true
    })

module.exports = mongoose.model("Resume", resumeSchema)