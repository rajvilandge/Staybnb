const Listing = require("../models/listing.js");

// to require geocoding : copied from github mapbox/mabox-sdk-js
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

// to require access token
const mapToken = process.env.MAP_TOKEN;

//  copied from github mapbox/mabox-sdk-js
const geocodingClient = mbxGeocoding({ accessToken: mapToken });


// 1. Index Route callback is copied here
module.exports.index =  async (req, res) => {
    const allListings = await Listing.find( {} );
    res.render("listings/index.ejs", {allListings });
}

// 2. New Route callback is copied here
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

//3. Show Route callback is copied here
module.exports.showListing =  async(req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews", 
            populate: {
                path: "author",
            }, 
        })
        .populate("owner");

    // flash failure 
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist !");
        return res.redirect("/listings");
    }

    console.log(listing);
    return res.render("./listings/show.ejs", { listing });
}

// 4. Create Route callback is copied here
module.exports.createListing = async (req, res, next) => {
    // copied from github/mapbox/mapbox-sdk-js - docs-services.md-geocoding-forward
    let response = await geocodingClient
    .forwardGeocode({
        query: req.body.listing.location,
        limit: 1,
        })
    .send();

    // backend to parse
    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;

    newListing.image = { url, filename };

    // adding geometry
    newListing.geometry = response.body.features[0].geometry;
    let savedListing = await newListing.save();

    // flash
    req.flash("success", "New Listing Created !");
    return res.redirect("/listings");
}

// 5. Edit Route callback is copied here
module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    // flash failure 
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist !");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");

    return res.render("listings/edit.ejs", { listing, originalImageUrl });
}

// 6. Update Route callback is copied here
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing =  await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    // backend to parse
    if(typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();
    }

    // flash for update
    req.flash("success", "Listing Updated !");
    return res.redirect(`/listings/${id}`);
}

// 7. Delete Route callback is copied here
module.exports.destroyListing = async(req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);

    // flash for delete
    req.flash("success", "Listing Deleted !");
    return res.redirect("/listings");
}
