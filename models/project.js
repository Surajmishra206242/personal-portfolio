const mongoose = require("mongoose");


const projectSchema = new mongoose.Schema({

    title: {

        type: String,

        required: true

    },


    description: {

        type: String,

        required: true

    },


    tech: {

        type: String,

        required: true

    },


    image: {

        type: String,

        default: "default.png"

    },


    github: {

        type: String

    },


    live: {

        type: String

    },


    createdAt: {

        type: Date,

        default: Date.now

    }

});



module.exports = mongoose.model(
    "Project",
    projectSchema
);