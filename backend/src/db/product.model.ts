import mongoose, { Document, Schema } from "mongoose";
import { ReviewFeatures } from "@src/interfaces/reviews";
import { SustainabilityScoreResponse } from "@src/interfaces/sustainability";

interface Product extends Document {
  sentiment_score: number;
  review_count: number;
  features: ReviewFeatures;
  sustainability_scores: SustainabilityScoreResponse;
  createdAt: Date; // This field is automatically created by Mongoose
  updatedAt: Date; // This field is automatically created by Mongoose
}

const reviewSchema: Schema = new Schema<Product>(
  {
    sentiment_score: { type: Number, required: true },
    review_count: { type: Number, required: true },
    features: [
      {
        name: { type: String, required: true },
        score: { type: Number, required: true },
        review_count: { type: Number, required: true },
      },
    ],
    sustainability_scores: {
      tdp: { type: Number, required: true },
      benchmark: { type: Number, required: true },
      power_efficiency: { type: Number, required: true },
      percentile: { type: Number, required: true },
    },
  },
  { timestamps: true } // This option automatically adds createdAt and updatedAt fields
);

const ProductData = mongoose.model<Product>("ProductData", reviewSchema);
export {ProductData};
