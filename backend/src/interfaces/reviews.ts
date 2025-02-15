export interface ReviewResponse {
    lengthOfReviews: number;
    comments: ReviewComment[];
}

export interface ReviewComment {
    text: string;
    id: string;
    language: string;
}

export interface AnalayzeSentimentResponse {
    score: number,
    confidenceLevel: number,
    features?: ReviewFeatures
}

export interface ReviewFeatures {
    [key: string]: string;
}