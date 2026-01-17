const express = require("express");

// mergeParams : to merge listing/:id to /reviews
const router = express.Router({ mergeParams: true });

// to require wrapAsync
const wrapAsync = require("../utils/wrapAsync.js");

// to require ExpressError
const ExpressError = require("../utils/ExpressError.js");

// to add Middleware for 
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");

// to require Listing
const Listing = require("../models/listing.js");

// to require reviews
const Review = require("../models/review.js");

// to require controller
const reviewController = require("../controllers/reviews.js");


//  Reviews : Post Route
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

// Review : Delete Post Route
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));


module.exports = router;