# Backend setup

## Steps to start your own service

1. Clone this repository
2. Install Node.js if you don’t already have it
3. Run `npm i` to install all packages
4. Create your own local development database and test database and configure `.env` and `.env.local` variables based on the `.env.example`
5. Run application with `npm run dev`
6. Go to `http://localhost:8000/`

---

## Deployment

Environment variables examples are in `.env.example`. This project needs to run on Node and needs MongoDB database.

For deployment use the following steps:

1. npm run build
2. npm start


## Quick intro to project structure

This project consists of the following layers:

- `config`: Parses all environment variables for application and database configuration
- `controllers`: Accept requests and return responses. Route definitions are made in controllers
- `db`: Database configuration, model definitions
- `services`: Business logic, connecting controllers to the database, and communicating directly with database models or external services
- `middlewares`: Express middlewares that can be used directly in Express Routerin controllers
- `shared`: Shared logic and reusable utility code.
- `interfaces`: DTO objects and Request and Response type interfaces (TypeScript).
- `commands`: Specific commands to run the application in a different mode than the default HTTP mode, such as starting a queue, subscribing to a queue, performing management instructions, and so on.
- `tests`: Tests and shared test helpers.

## DEV and TEST configurations

This application has two environment cofigurations:

- `.env` - DEV environment configuration
- `.env.test` - TEST environment configuration

Copy `.env.example` into `.env` and `.env.test` and modify variables for your local development environment.

## Tests

It hasn’t been implemented yet