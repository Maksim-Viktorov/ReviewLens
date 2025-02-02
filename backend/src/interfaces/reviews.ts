export interface ReviewResponse {
    id: number;
    positive_count: number;
    negative_count: number;
    last_update_time: Date;
    features: ReviewFeature[];
    reviews?: Review[];
}

// TODO: Add more fields to the ReviewFeature interface
interface ReviewFeature {
    name: string;
}

// TODO: Add more fields to the Review interface
interface Review {
    name: string;
}