export interface ReviewResponse {
    id: number;
    positive_count: number;
    negative_count: number;
    last_update_time: Date;
    features: ReviewFeature[];
    reviews?: Review[];
    phoneNumbers: string[];
}

interface ReviewFeature {
    name: string;
}

interface Review {
    name: string;
}