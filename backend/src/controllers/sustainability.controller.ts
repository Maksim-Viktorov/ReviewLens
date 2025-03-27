import { Controller, Get, Queries, Route } from 'tsoa';
import SustainabilityService from '@src/services/sustainability';
import { SustainabilityScoreResponse } from '@src/interfaces/sustainability';
import { SustainabilityProductParams } from '@src/interfaces/sustainability';

@Route('sustainability')
export class SustainabilityController extends Controller {

  @Get("{productCode}")
  public async getScore(productCode: string, @Queries() params: SustainabilityProductParams): Promise<SustainabilityScoreResponse> {

    return await SustainabilityService.getScore(productCode, params);
  }
}
