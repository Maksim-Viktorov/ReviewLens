const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema(
    {
        _id: String,
        score: {
            type: Number,
            required: true
        },
        review_count: {
            type: Number,
            required: true
        },
        features: [
            {
                name: String,
                score: Number,
                review_count: Number
            }
        ]
    },
    {
        timestamps: true
    }
);

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;