import { env } from 'process';

export default {
  port: +(process.env.PORT || 8080),
  basePath: '/api',
  languageKey: env.LANGUAGE_KEY || 'test',
  languageEndpoint: env.LANGUAGE_ENDPOINT || 'test',
  powerreviewUrl: 'https://display.powerreviews.com/m/1972472054/l/all/product/'
};
