import { Controller, Get, Post, Route } from 'tsoa';
import axios from 'axios';
import config from '@src/config';

import { TextAnalyticsClient, AzureKeyCredential } from "@azure/ai-text-analytics";

@Route('review')
export class ReviewController extends Controller {
  @Get("{productId}")
  public async getReviews(productId: string): Promise<any> {

    // powerreviewsg
    let maxPage = 0;
    let flag = true;
    let allReviews: any = [];
    while (flag) {
      const response = await axios.get(`https://display.powerreviews.com/m/1972472054/l/all/product/${productId}/reviews?apikey=c96a69b4-3ad1-4f2d-b12d-ad426b28f572&_noconfig=true&page_locale=en_IE&sort=Newest&paging.size=10&paging.from=${maxPage}`);
      if (response.data.paging?.next_page_url === undefined) {
        flag = false;
      }
      if (maxPage === 0) {
        flag = false;
      }
      maxPage++;
      allReviews = allReviews.concat(response.data.results[0].reviews);
    }
    let allComments: any = [];
    for (let i = 0; i < allReviews.length; i++) {
      allComments = allComments.concat({
        text: allReviews[i].details.comments,
        id: `${i}`,
        language: 'en',
      });
    }

    // llm
    const client = new TextAnalyticsClient(config.languageEndpoint, new AzureKeyCredential(config.languageKey));

    const results: any = await client.analyzeSentiment(allComments, {
      includeOpinionMining: true,
    });

    let pos = 0;
    let neg = 0;
    for (let i = 0; i < results.length; i++) {
      if (results[i].sentiment = "positive") {
        pos++;
      }
      else if (results[i].sentiment = "negative") {
        neg++;
      }
    }
    const weightedScore = (pos * 1 + neg * -1) / allReviews.length;

    // Convert to percentage score for easier understanding (0 to 100 scale)
    return {
      score: (weightedScore + 1) * 50,
      results: results
    };  // Transforms the score to a range of 0-100
  }

  @Get("test/{productId}")
  public async getReviewsTest(productId: string): Promise<any> {
    console.log(productId);
    return {
      score: 77,
      features: [
        {
          productId: 26,
          score: 67,
          updated_time: "7 feb 2025",
          features : {
            screen: { score: 70 },
            battery_life: { score: 50 }
          }
        },
        {
          productId: 77,
          score: 77,
          updated_time: "8 feb 2025",
          features : {
            screen: { score: 90 },
            battery_life: { score: 11 }
          }
        },
      ]
    };
  }

  @Post()
  public async createReview(): Promise<string> {
    return 'OK';
  }
}
