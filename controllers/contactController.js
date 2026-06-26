const Contact = require("../models/contact");



// Save contact message

exports.sendMessage = async (req, res) => {


    try {


        const {
            name,
            email,
            message
        } = req.body;



        await Contact.create({

            name,

            email,

            message

        });



        res.render("contact", {

            success: "Message sent successfully!"

        });



    } catch (error) {


        console.log(error);


        res.render("contact", {

            error: "Something went wrong!"

        });


    }

};





// Get all messages (Admin)

exports.getMessages = async (req, res) => {


    try {


        const messages = await Contact.find();


        res.render("messages", {

            messages

        });



    } catch(error){


        console.log(error);


        res.status(500)
        .send("Server Error");


    }


};





// Delete message (Admin)

exports.deleteMessage = async(req,res)=>{


    try{


        await Contact.findByIdAndDelete(
            req.params.id
        );


        res.redirect("/messages");



    }catch(error){


        console.log(error);


        res.status(500)
        .send("Delete Failed");


    }


};