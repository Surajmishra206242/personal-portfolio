const express = require("express");
const router = express.Router();

const nodemailer = require("nodemailer");

// Contact page
router.get("/", (req, res) => {
    res.render("contact");
});

// Send email
router.post("/", async (req, res) => {

    const { name, email, message } = req.body;

    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: process.env.EMAIL,
            pass: process.env.PASSWORD
        }
    });

    const mailOptions = {
        from: process.env.EMAIL,
        to: "iamsurajmishra761@gmail.com",
        replyTo: email,
        subject: `Portfolio Contact Form ${name}`,
        text: `
Name: ${name}
Email: ${email}
Message: ${message}
        `
    };

    try {

        // Verify SMTP connection
        await transporter.verify();
        console.log("SMTP Server Connected");

        // Send email
        await transporter.sendMail(mailOptions);

        console.log("Email sent successfully");

        res.redirect("/");

    } catch (error) {

        console.error("Email Error:", error);

        res.status(500).send("Email sending failed");

    }

});

module.exports = router;