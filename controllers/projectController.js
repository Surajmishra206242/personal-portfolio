const Project = require("../models/project");


// Show all projects

exports.getProjects = async (req, res) => {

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

};





// Show single project

exports.getSingleProject = async (req, res) => {


    try {


        const project = await Project.findById(
            req.params.id
        );


        res.render("projectDetails", {
            project
        });



    } catch(error){


        console.log(error);

        res.status(500)
        .send("Project Not Found");


    }


};






// Add new project (Admin)

exports.createProject = async (req,res)=>{


    try{


        await Project.create(req.body);


        res.redirect("/projects");



    }catch(error){


        console.log(error);

        res.status(500)
        .send("Cannot create project");


    }


};






// Delete project (Admin)

exports.deleteProject = async(req,res)=>{


    try{


        await Project.findByIdAndDelete(
            req.params.id
        );


        res.redirect("/projects");



    }catch(error){


        console.log(error);

        res.status(500)
        .send("Delete failed");


    }


};