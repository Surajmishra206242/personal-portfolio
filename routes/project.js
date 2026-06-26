const router = require("express").Router();

const Project = require("../models/project");



// Show all projects

router.get("/", async (req, res) => {


    try {


        const projects = await Project.find();



        res.render("projects", {

            projects

        });



    } catch (error) {


        console.log(error);


        res.status(500)
        .send("Server Error");


    }


});



module.exports = router;