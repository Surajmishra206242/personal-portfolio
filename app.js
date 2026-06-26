const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");


dotenv.config();


const app = express();


// MongoDB Connection
connectDB();


// EJS
app.set("view engine","ejs");


// Middleware
app.use(express.static("public"));

app.use(express.urlencoded({
    extended:true
}));


// Routes

app.use("/", require("./routes/index"));

app.use("/about",
require("./routes/about"));

app.use("/projects",
require("./routes/project"));

app.use("/contact",
require("./routes/contact"));

app.use("/education",
require("./routes/education"));

app.use("/skills",
require("./routes/skill"));


// Services route
app.use("/services",
require("./routes/service"));



// Server (Render compatible)
const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{

    console.log(`Server running on port ${PORT}`);

});