import express, { json, urlencoded, Response, Request } from 'express';
import swaggerUi from 'swagger-ui-express';

import { RegisterRoutes } from './appRoutesTSOA';
import swaggerJSON from './swagger.json';
import config from './config';

class App {
  private app: express.Express;

  constructor() {
    this.app = express();

    this.mountMiddlewares();
  }

  public getApp() {
    return this.app;
  }

  swaggerHandler = (_req: Request, res: Response): void => {
    res.send(swaggerUi.generateHTML(swaggerJSON));
  };

  mountMiddlewares() {
    this.app.use(urlencoded({extended: true}));
    this.app.use(json());
    this.app.use(`${config.basePath}/docs`, swaggerUi.serve, this.swaggerHandler);
    RegisterRoutes(this.app);
  }
}

export default App;
