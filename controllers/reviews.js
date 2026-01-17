// to require Listing
const Listing = require("../models/listing.js");

// to require reviews
const Review = require("../models/review.js");


// POst Route:
module.exports.createReview = async( req, res) => {
    let listing = await Listing.findById(req.params.id);

    //   req.body.review has : review[rating] & review[comment]
    let newReview = new Review(req.body.review);
   
    // new author authorization
    newReview.author = req.user._id;
    
    // tp push reviewd from listing.js schema
    listing.reviews.push(newReview);
    await newReview.save();  

    // to save existing listing
    await listing.save();

    // flash for review
    req.flash("success", "New Review Created !");
    return res.redirect(`/listings/${listing._id}`);
}


// Delete Review
module.exports.destroyReview = async( req, res) => {
    let { id, reviewId } = req.params;
    // deleting review from array of listings
    await Listing.findByIdAndUpdate(id, {$pull : {reviews : reviewId}});
    await Review.findByIdAndDelete(reviewId);
    
    // flash for review
    req.flash("success", "Review Deleted !");

    return res.redirect(`/listings/${id}`);
}