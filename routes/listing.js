const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");

// wrapAsync
const wrapAsync = require("../utils/wrapAsync.js");

// middleware
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

// controllers
const listingController = require("../controllers/listings.js");

// multer setup
const multer = require("multer");

// to require cloud config
const { storage } = require("../cloudConfig.js");

const upload = multer({ storage });  

// 1. INDEX + CREATE ROUTES
router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(
    isLoggedIn,
    upload.single("listing[image]"),   
    validateListing,                   
    wrapAsync(listingController.createListing)
    );


// 2. NEW FORM
router.get("/new", isLoggedIn, listingController.renderNewForm);

// 3. SHOW + UPDATE + DELETE
router
    .route("/:id")
    .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,                   
    wrapAsync(listingController.updateListing)
    )
    .get(wrapAsync(listingController.showListing))
    .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
    );



// 4. EDIT FORM
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;
