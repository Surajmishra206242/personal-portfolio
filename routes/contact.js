const express = require("express");
const router = express.Router();

const nodemailer = require("nodemailer");


// Contact page
router.get("/", (req,res)=>{

    res.render("contact");

});




// Send email
router.post("/", async(req,res)=>{


    const {name,email,message} = req.body;



    const transporter = nodemailer.createTransport({

        service:"gmail",

        auth:{
            user:process.env.EMAIL,
            pass:process.env.PASSWORD
        }

    });



    const mailOptions = {


        from: process.env.EMAIL,

        to: "iamsurajmishra761@gmail.com",

        replyTo: email,

        subject:`Portfolio Contact From ${name}`,


        text:`

        Name: ${name}

        Email: ${email}

        Message: ${message}

        `

    };



    try{

        await transporter.sendMail(mailOptions);

        res.redirect("/");


    }catch(error){

        console.log(error);

        res.status(500).send("Email sending failed");

    }


});



module.exports = router;