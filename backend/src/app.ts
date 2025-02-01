import express, { json, urlencoded } from 'express';

class App {
  private app: express.Express;

  constructor() {
    this.app = express();
  }

  public getApp() {
    return this.app;
  }


  mountMiddlewares() {

    this.app.use(
      urlencoded({
        extended: true,
      })
    );

    this.app.use(json());
  }
}

export default App;
