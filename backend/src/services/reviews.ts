// import Reviews from '@src/db/models/reviews';
import {
  AnalayzeSentimentResponse,
  ReviewFeatures,
  ReviewResponse,
} from '@src/interfaces/reviews';
import axios from 'axios';
import { faker } from '@faker-js/faker';
import { TextAnalyticsClient } from "@azure/ai-text-analytics";
import config from '@src/config';
import { ReviewComment } from '@src/interfaces/reviews';
import '@src/interfaces/index';
import OpenAI from 'openai';

// import Product from '@src/db/product.model';

class ReviewService {
  static getComments = async (size: number, maxPages: number, productId: string): Promise<ReviewResponse> => {
    // 
    // const product = await Product.findById("123");
    // console.log(product);
    //


    const defaultSettings = `${productId}/reviews?apikey=c96a69b4-3ad1-4f2d-b12d-ad426b28f572&_noconfig=true&page_locale=en_IE&sort=Newest`

    let maxPage = 0;
    let flag = true;
    let allReviews: any = [];

    while (flag) {
      const customSettings = `&paging.size=${size}&paging.from=${maxPage}`;
      const url = config.powerreviewUrl + defaultSettings + customSettings;
      try {
        const response: any = await axios.get(url);

        if (response.data.paging?.next_page_url === undefined) {
          flag = false;
        }
        if (maxPage === maxPages) {
          flag = false;
        }

        maxPage++;
        allReviews = allReviews.concat(response.data.results[0].reviews);
      } catch (error) {
        console.error("Error fetching comments:", error);
        flag = false;
      }
    }

    let allComments: ReviewComment[] = [];
    for (let i = 0; i < allReviews.length; i++) {
      allComments = allComments.concat({
        text: allReviews[i].details.comments,
        id: `${i}`,
        language: 'en',
      });
    }
    
    return allComments;
  };

  static createSentiment = async (comments: ReviewComment[], azureClient: TextAnalyticsClient): Promise<AnalayzeSentimentResponse> => {
    let results: any = [];
    let pos = 0;
    let neg = 0;
    for (let i = 0; i < comments.length; i += 10) {
      const batch = comments.slice(i, i + 10);
      const batchResults: any = await azureClient.analyzeSentiment(batch, {
        includeOpinionMining: true,
      });
      results = results.concat(batchResults);
  
      for (let j = 0; j < batchResults.length; j++) {
        if (batchResults[j].sentiment === "positive") {
          pos++;
        } else if (batchResults[j].sentiment === "negative") {
          neg++;
        }
      }
    }

    const features: ReviewFeatures = {};
    for (let i = 0; i < results.length; i++) {
      for (let j = 0; j < results[i].sentences.length; j++) {
        for (let k = 0; k < results[i].sentences[j].opinions.length; k++) {
          features[results[i].sentences[j].opinions[k].target.text] = results[i].sentences[j].opinions[k].target.sentiment;
        }
      }
    }

    const weightedScore = (pos * 1 + neg * -1) / comments.length;
    const confScore = comments.length >= 100 ? 100 : comments.length;
    return {
      score: (weightedScore + 1) * 50,
      confidenceLevel: confScore,
      features: features
    };
  };

  static createTestSentiment = async (): Promise<AnalayzeSentimentResponse> => {
    const featuresSize = Math.floor(Math.random() * 11)
    const features: any = {}

    for (let i = 0; i < featuresSize; i++) {
      features[`${faker.hacker.adjective()}`] = Math.random() < 0.5 ? "positive" : "negative"
    }

    return {
      score: Math.floor(Math.random() * 101),
      confidenceLevel: Math.floor(Math.random() * 101),
      features: {
        ...features
      }
    }
  }

  static openAIFilter = async (comments: ReviewComment[], openAIClient: OpenAI): Promise<ReviewComment[]> => {
    const productId = "Dell XPS 13";
    const arr = comments;

    let template = `Given the following array of \"reviews\", return an array in json object where each \"review\", after the analysis, is either left the same if all sentences represent a sentiment towards the ${productId} laptop and/or its components, stripped of the sentences that do not give an opinion of the ${productId} laptop and/or its components, remove from array if none of the sentences give an opinion the ${productId} laptop and/or its components`

    template += "\n\n[\n\"";
    for (let i = 0; i < arr.length; i++) {
      template+= JSON.stringify(arr[i]) + "\", \n\"";
    }
    template = template.slice(0, -4);
    template += "\"\n]\n\n";

    const completion = await openAIClient.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a precise text analyzer that extracts only opinions about a product.",
        },
        {
          role: "user",
          content: template,
        },
      ],
      response_format: { type: "json_object" },
    });

    let content: any = completion.choices[0].message.content


    if (content){
      comments = JSON.parse(content).reviews
    }

    return comments;
  }

  static filterFeatures = async (features: ReviewFeatures): Promise<ReviewFeatures> => {
    const filteredFeatures: ReviewFeatures = {};
    
    for (const [key, value] of Object.entries(features)) {
      if (await ReviewService.isRelevantString(key) && 
            !filteredFeatures[key.toLowerCase()]) {
        filteredFeatures[key.toLowerCase()] = value;
      }
    }

    return filteredFeatures;
  }

  private static isRelevantString = async (inputString: string): Promise<boolean> => {
    const fireList = [
      "dell", "device", "machine", "laptop",
      "computer", "pc", "staff", "features",
    ];

    return !fireList.includes(inputString.toLowerCase());
  }
}

export default ReviewService;
