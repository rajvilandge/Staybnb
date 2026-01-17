const Listing = require("./models/listing");
const Review = require("./models/review");

const ExpressError = require("./utils/ExpressError.js");

// to require schema.js
const { listingSchema, reviewSchema } = require("./schema.js");

// Check if user is logged in or not
module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "you must be logged in into listing");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};


module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    // authorization
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}




// validation schema for listing in form of Middleware:
module.exports.validateListing = ((req, res, next) => {
    let { error } =  listingSchema.validate(req.body);
    if (error) {
        // to combine error message
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else {
        next();
    }
});


//  validation schema for review in form of Middleware:
module.exports.validateReview = ((req, res, next) => {
    let { error } =  reviewSchema.validate(req.body);
    if (error) {
        // to combine error message
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else {
        next();
    }
});


// review owner should delete review
module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;
    // authorization
    let review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}




