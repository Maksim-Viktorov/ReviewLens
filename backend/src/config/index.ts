import { env } from 'process';

export default {
  port: +(env.PORT || 8000),
  basePath: '/api',
};
