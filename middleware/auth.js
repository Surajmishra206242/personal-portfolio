const auth = (req, res, next) => {


    // Check if user is logged in

    if(req.session && req.session.user){

        next();

    }
    else{

        res.redirect("/login");

    }


};


module.exports = auth;