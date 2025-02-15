import { Controller, Get, Route } from 'tsoa';

import ReviewService from '@src/services/reviews';
import { AnalayzeSentimentResponse } from '@src/interfaces/reviews';

@Route('review')
export class ReviewController extends Controller {
  @Get("{productId}")
  public async getReviews(productId: string): Promise<AnalayzeSentimentResponse> {

    const commentsRes = await ReviewService.getComments(10, 5, productId);
    const sentRes = await ReviewService.createSentiment(commentsRes.comments, commentsRes.lengthOfReviews);

    return sentRes;
    
  }

  @Get("test/{productId}")
  public async getReviewsTest(productId: string): Promise<AnalayzeSentimentResponse> {
    
    console.log(productId);
    return ReviewService.createTestSentiment();
    
  }
}
