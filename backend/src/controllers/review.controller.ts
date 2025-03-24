import { Controller, Get, Route, Path, Request, Queries} from 'tsoa';
import express from 'express';
import ReviewService from '@src/services/reviews';
import SustainabilityService from '@src/services/sustainability';
import { ReviewFeatures, SentimentResponse } from '@src/interfaces/reviews';
import { SustainabilityProductParams } from '@src/interfaces/sustainability';
import { BackendResponse } from '@src/interfaces/response';

import { fetchProductById, modifyProduct, createProduct } from "../db/utils/product";


@Route('review')
export class ReviewController extends Controller {
  @Get("{productId}/{productCode}")
  public async getReviews(@Path() productId: string, @Path() productCode: string,
      @Queries() productParams: SustainabilityProductParams, @Request() request: express.Request): Promise<BackendResponse> {
    try {
      console.log("Query Params: ", productParams);
      // Step 1: Check if product exists
      const product = await fetchProductById(productId);
      let reviews; // Reviews we will use to perform analysis
      let sentiment_score, review_count, features, sustainability_scores;

      // Get the last update timestamp (in milliseconds)
      const lastUpdateTime = product ? product.updatedAt.getTime() : 0;

      // Step 2: Retrieve current score and data 
      if (product) {
        console.log("product is in database");
        console.log("last update time:", lastUpdateTime);
        ({ sentiment_score, review_count, features, sustainability_scores } = product);

        // Step 2.a: Fetch new reviews from PowerReviews 
        reviews = await ReviewService.getComments(25, 3, productId, lastUpdateTime);
        // Step 2.b: Filter relevant reviews using OpenAI 
        reviews = await ReviewService.openAIFilter(reviews, request.openAIClient);
        console.log("reviews:", reviews);
        if (reviews.length === 0) {
          console.log("No new relevant reviews");
          return { sentiment_score, confidence_level: Math.min(100, review_count), features, sustainability_scores};
        }

      // Step 3: If product doesn't exist, fetch 100 initial reviews and filter them
      } else {
        reviews = await ReviewService.getComments(25, 3, productId, NaN);
        reviews = await ReviewService.openAIFilter(reviews, request.openAIClient);
        if (reviews.length === 0) {
          console.log("Not enough reviews for sentiment analysis");
          sustainability_scores = await SustainabilityService.getScore(productCode, productParams);
          return { sentiment_score: 0, confidence_level: 0, features: {}, sustainability_scores};
        }
      }

      // Step 4: Analyze sentiment using Azure AI 
      const sentimentAnalysis = await ReviewService.createSentiment(reviews, request.azureClient);
      const newScore = sentimentAnalysis.score;
      const newReviewCount = reviews.length;

      // Step 5: Compute total score with weighted average
      if (product) {
        sentiment_score = ((newScore * newReviewCount) + ((sentiment_score ?? 0) * (review_count ?? 0))) / (newReviewCount + (review_count ?? 0));
        review_count = (review_count ?? 0) + newReviewCount;
      } else {
        sentiment_score = newScore;
        review_count = newReviewCount;
      }

      // Step 6: Feature identification and filtering
      const newFeatures = sentimentAnalysis.features;

      // Step 7: Update database or create new entry 
      if (product) {
        const allFeatures: ReviewFeatures = { ...product.features ?? {}}; // Copy existing features

        for (const [key, newFeature] of Object.entries(newFeatures ?? {})) {
          if (allFeatures[key]) {
            // Feature exists → Update score and review count
            allFeatures[key].score = ((allFeatures[key].score * allFeatures[key].review_count) + 
                                      (newFeature.score * newFeature.review_count)) 
                                      / (allFeatures[key].review_count + newFeature.review_count);
            allFeatures[key].review_count += newFeature.review_count;
          } else {
            // New feature → Add directly
            allFeatures[key] = newFeature;
          }
        }

        
        console.log("modifying product");
        await modifyProduct(productId, { sentiment_score, review_count, features: newFeatures });
      } else {
        sustainability_scores = await SustainabilityService.getScore(productCode, productParams);
        console.log(productId, sentiment_score, review_count, newFeatures, sustainability_scores);
        await createProduct({_id: productId, sentiment_score, review_count, features: newFeatures, sustainability_scores });
      }

      // Step 8: Calculate confidence level and send to frontend
      return { sentiment_score, features, sustainability_scores, confidence_level: sentimentAnalysis.confidenceLevel };
      
    } catch (error) {
      throw new Error(error as string);
    }
  }

  @Get("test/{productId}")
  public async getReviewsTest(productId: string): Promise<SentimentResponse> {
    
    console.log(productId);
    return ReviewService.createTestSentiment();
    
  }
}
