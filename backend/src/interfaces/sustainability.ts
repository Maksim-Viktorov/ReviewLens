export interface SustainabilityProductParams {
   country: string,
   customerset: string,
   language: string,
   segment: string
}

export interface SustainabilityScoreResponse {
    processorModel: string,
    tdp: number,
    perfomancePoints: number,
    energyPoints: number
    percentile: number
}