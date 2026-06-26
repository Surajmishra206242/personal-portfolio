const express = require("express");

const router = express.Router();


// Services page
router.get("/", (req, res) => {

    res.render("services");

});


module.exports = router;