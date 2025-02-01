// import Reviews from '@src/db/models/reviews';
import {
  ReviewResponse,
} from '@src/interfaces/reviews';

class ReviewService {
  static getReviews = async (): Promise<ReviewResponse[]> => {
    // implement mognoose query here
    return [];
  };
}

export default ReviewService;
