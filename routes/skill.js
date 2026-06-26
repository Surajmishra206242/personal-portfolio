const router = require("express").Router();


router.get("/", (req,res)=>{


    const skills = [

        {
            title:"Frontend",
            icon:"bi-globe",
            items:[
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.js",
                "Bootstrap"
            ]
        },


        {
            title:"Backend",
            icon:"bi-server",
            items:[
                "Node.js",
                "Express.js",
                "REST API",
                "MVC"
            ]
        },


        {
            title:"Database",
            icon:"bi-database",
            items:[
                "MongoDB",
                "MySQL",
                "Mongoose"
            ]
        },


        {
            title:"Programming",
            icon:"bi-code-slash",
            items:[
                "Python",
                "JavaScript"
            ]
        },


        {
            title:"Data Analysis",
            icon:"bi-bar-chart",
            items:[
                "SQL",
                "Excel",
                "Power BI"
            ]
        },


        {
            title:"Tools",
            icon:"bi-tools",
            items:[
                "Git",
                "GitHub",
                "VS Code"
            ]
        }


    ];


    res.render("skills", { skills });


});


module.exports = router;