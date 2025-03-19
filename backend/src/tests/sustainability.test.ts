import { SustainabilityService } from '@src/services/sustainability';
import { SustainabilityProductParams } from '@src/interfaces/sustainability';

let params: SustainabilityProductParams = {
    country: 'ie',
    customerset: 'iebsdt1',
    language: 'en',
    segment: 'bsd'
}

describe('testing getScore', () => {
    test('test 1', async () => {
        const productID = 'cn32038sc';

        const score = await SustainabilityService.getScore(productID, params);

        expect(score).toEqual({
            "processorModel": "Intel 1215U",
            "tdp": 15,
            "perfomancePoints": 5258.5,
            "energyPoints": 351,
            "percentile": 41
        });
    })
    test('test 2', async () => {
        const productID = 'cn96005cc';

        const score = await SustainabilityService.getScore(productID, params);

        expect(score).toEqual({
            "processorModel": "Intel 155H",
            "tdp": 15,
            "perfomancePoints": 7926.5,
            "energyPoints": 528,
            "percentile": 71
        });
    })
    test('test 3', async () => {
        const productID = 'cn54905';

        const score = await SustainabilityService.getScore(productID, params);

        expect(score).toEqual({
            "processorModel": "AMD 8540U",
            "tdp": 28,
            "perfomancePoints": 7632,
            "energyPoints": 273,
            "percentile": 26
        });
    })
    test('test 4', async () => {
        const productID = 'test';

        const score = await SustainabilityService.getScore(productID, params);

        expect(score).toEqual({
            "processorModel": "",
            "tdp": 0,
            "perfomancePoints": 0,
            "energyPoints": 0,
            "percentile": 0
        });
    })
})