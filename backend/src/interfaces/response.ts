import { ReviewFeatures } from "@src/interfaces/reviews";
import { SustainabilityScoreResponse } from "@src/interfaces/sustainability";

export interface BackendResponse {
  sentiment_score: number,
  confidence_level: number,
  features?: ReviewFeatures,
  sustainability_scores?: SustainabilityScoreResponse
}
