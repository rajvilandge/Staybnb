const User = require("../models/user.js");

// Signup : Get Route
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
}


// Signup : Post Route
module.exports.signup =  async (req, res, next) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({username, email});
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);

        // when user signup automatically logged in that user
        req.login(registeredUser, (err) => {
            if(err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust !");
            return res.redirect("/listings");
        });
    }
    catch(e) {
        req.flash("error", e.message);
        return res.redirect("/signup");
    }
}


// Login : Get Route
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
}


// Login : Post
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back to Wanderlust !");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    return res.redirect(redirectUrl);
}


// Logout : Get
module.exports.logout =  (req, res, next) => {
    // if we get error while logout ..call next with error
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "you are logged out !");
        return res.redirect("/listings");
    })
}