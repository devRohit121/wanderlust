const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");   // JOI for listing and review schema

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        //redirect URL
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "you must be logged in to create listings!!");
        return res.redirect("/login");
    }
        next();
}

//Post login page L58
module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

//setting authorization L58
module.exports.isOwner = async(req, res, next) => {
    let { id } = req.params;

    let listing = await Listing.findById(id);
    if (!listing.owner._id.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }

    next();
}

// For validation of schema server side  for listing schema
module.exports.validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// For validation of schema server side  for review schema
module.exports.validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

//setting authorization L58 for reviews
module.exports.isReviewAuthor = async(req, res, next) => {
    let { id, reviewId } = req.params;

    let review = await Review.findById(reviewId);
    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the author of this listing");
        return res.redirect(`/listings/${id}`);
    }

    next();
}