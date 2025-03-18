import { Controller, Get, Route, Request } from 'tsoa';
import express from 'express';
import ReviewService from '@src/services/reviews';
import { AnalayzeSentimentResponse } from '@src/interfaces/reviews';

@Route('review')
export class ReviewController extends Controller {
  @Get("{productId}")
  public async getReviews(productId: string, @Request() request: express.Request): Promise<AnalayzeSentimentResponse> {

    let comments = await ReviewService.getComments(25, 3, productId);
    comments = await ReviewService.openAIFilter(comments, request.openAIClient);
    const sentRes = await ReviewService.createSentiment(comments, request.azureClient);
    if (sentRes.features !== undefined){
      sentRes.features = await ReviewService.filterFeatures(sentRes.features);
    }

    return sentRes;
    
  }

  @Get("test/{productId}")
  public async getReviewsTest(productId: string): Promise<AnalayzeSentimentResponse> {
    
    console.log(productId);
    return ReviewService.createTestSentiment();
    
  }
}
