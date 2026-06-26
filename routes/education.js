const express = require("express");

const router = express.Router();


// Education page
router.get("/", (req,res)=>{

    res.render("education");

});


module.exports = router;