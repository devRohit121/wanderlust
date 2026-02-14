const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const multer = require('multer')
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });


const listingsController = require("../controllers/listings.js");

router
    .route("/")
    .get(wrapAsync(listingsController.index))  //index route
    .post(
        isLoggedIn, 
        upload.single("listing[image]"), 
        validateListing, 
        wrapAsync(listingsController.createListing))  //createPost

// New Route
router.get("/new", isLoggedIn, listingsController.renderNew);

router
    .route("/:id")
    .get(wrapAsync(listingsController.showListing)) //show route
    .put(
        isLoggedIn, 
        isOwner,
        upload.single("listing[image]"),
        validateListing, 
        wrapAsync(listingsController.updateListing)) //updateroute
    .delete(
        isLoggedIn, 
        isOwner, 
        wrapAsync(listingsController.destroyListing)); // delete route


// Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingsController.renderEditForm));

module.exports = router;

// Index Route
// router.get("/", wrapAsync(listingsController.index));

// New Route
// router.get("/new", isLoggedIn, listingsController.renderNew);

// Show Route
// router.get("/:id", wrapAsync(listingsController.showListing));

// Create Route
// router.post("/", isLoggedIn, validateListing, wrapAsync(listingsController.createListing));

// Edit Route
// router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingsController.renderEditForm));

// Update Route
// router.put("/:id", isLoggedIn, isOwner, validateListing, wrapAsync(listingsController.updateListing));

// Delete Route
// router.delete("/:id", isLoggedIn, isOwner, wrapAsync(listingsController.destroyListing));
