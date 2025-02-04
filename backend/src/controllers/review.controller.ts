import { Controller, Get, Post, Route } from 'tsoa';

@Route('review')
export class ReviewController extends Controller {
  @Get()
  public async getReviews(): Promise<string> {
    return 'OK';
  }

  @Post()
  public async createReview(): Promise<string> {
    return 'OK';
  }
}
