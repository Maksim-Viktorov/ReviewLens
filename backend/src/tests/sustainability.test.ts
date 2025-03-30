import { SustainabilityService } from '@src/services/sustainability';
import { SustainabilityProductParams } from '@src/interfaces/sustainability';

let params: SustainabilityProductParams = {
    country: 'ie',
    customerset: 'iebsdt1',
    language: 'en',
    segment: 'bsd'
}

describe('testing getScore', () => {
    test('testing score of product cn32038sc', async () => {
        const productID = 'cn32038sc';

        const score = await SustainabilityService.getScore(productID, params);

        expect(score).toEqual({
            "processorModel": "Intel 1215U",
            "tdp": 15,
            "performancePoints": 5258.5,
            "energyPoints": 351,
            "percentile": 41
        });
    })
    test('testing score of product cn96005cc', async () => {
        const productID = 'cn96005cc';

        const score = await SustainabilityService.getScore(productID, params);

        expect(score).toEqual({
            "processorModel": "Intel 155H",
            "tdp": 15,
            "performancePoints": 7926.5,
            "energyPoints": 528,
            "percentile": 71
        });
    })
    test('testing score of product cn54905', async () => {
        const productID = 'cn54905';

        const score = await SustainabilityService.getScore(productID, params);

        expect(score).toEqual({
            "processorModel": "AMD 8540U",
            "tdp": 28,
            "performancePoints": 7632,
            "energyPoints": 273,
            "percentile": 26
        });
    })
    test('testing score with invalid productId', async () => {
        const productID = 'test';

        const score = await SustainabilityService.getScore(productID, params);

        expect(score).toEqual({
            "processorModel": "none",
            "tdp": 0,
            "performancePoints": 0,
            "energyPoints": 0,
            "percentile": 0
        });
    })
})