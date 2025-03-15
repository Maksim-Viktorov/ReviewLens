import mongoose, { Document, Schema } from 'mongoose';

interface Feature {
    name: string;
    score: number;
    review_count: number;
}

interface SustainabilityScores {
    overall: number;
    power_consumption: number;
    power_efficiency: number;
}

interface Review extends Document {
    _id: string;
    score: number;
    review_count: number;
    features: Feature[];
    sustainability_scores: SustainabilityScores[];
}

const reviewSchema: Schema = new Schema<Review>(
    {
        _id: { type: String, required: true },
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
                name: { type: String, required: true },
                score: { type: Number, required: true },
                review_count: { type: Number, required: true }
            }
        ],
        sustainability_scores: [
            {
                overall: { type: Number, required: true },
                power_consumption: { type: Number, required: true },
                power_efficiency: { type: Number, required: true }
            }
        ]
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model<Review>("Review", reviewSchema);

export default Product;
