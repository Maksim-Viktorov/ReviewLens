import { SustainabilityProductParams, SustainabilityScoreResponse } from '@src/interfaces/sustainability';
import axios from 'axios';
import _sustainabilityData from '@src/services/sustainabilityData.json'
const sustainabilityData = _sustainabilityData as any;

async function fetchJsonURL(url: string) {
   try {
      const response: any = await axios.get(url, {
         headers: { 'Content-Type': 'application/json' }
      });
      return response.data;
   }
   catch (error) {
      
      console.error("Error fetching data:", error);
      return null;
   }
}

export class SustainabilityService {

   static async getScore(productCode: string, params: SustainabilityProductParams): Promise<SustainabilityScoreResponse> {
      console.log("Received params:", params);
      var url = "https://personalization.dell.com/psvc/productfeedv4/v4/productfeed?" +
                "country=" + params.country + "&customerSet=" + params.customerset + "&language=" +
                params.language + "&segment=" + params.segment +"&productIds=" + productCode;
      const data = await fetchJsonURL(url);
      var score: SustainabilityScoreResponse = {
         processorModel: "none", tdp: 0,
         performancePoints: 0, energyPoints: 0,
         percentile: 0
      };
      try {
         const spec = data[0].content.techSpecs.find((spec: any) => spec.techSpecCode === "PROC");
         console.log("Processor spec:", spec.techSpecDesc);
         const masks = [/.*(Intel).*?\si?[3579].*?[-\s](\d\w+)/,
                       /.*(Intel).*?\s([A-Z]\d+)/,
                       /.*(AMD).*?\s[3579].*?\s(\d\w+)/,
                       /.*(Snapdragon).*?\s(\w+-\d+-\d+)/];
         for (const mask of masks) {
            const match = mask.exec(spec.techSpecDesc);
            if (match) {
               score.processorModel = match[1] + " " + match[2];
               const processor = sustainabilityData[score.processorModel];
               if (processor !== undefined) {
                  score.tdp = processor["TDP"];
                  score.performancePoints = processor["Performance Points"];
                  score.energyPoints = processor["Energy Points"];
                  score.percentile = processor["Percentile"];
               }
               break;
            }
         }
      } catch (error) {
         console.error("Error fetching processor spec:", error);
      }
      return score;
   }
}

export default SustainabilityService;