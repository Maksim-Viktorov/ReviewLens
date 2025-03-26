FROM node:18.11.0

# create root application folder
WORKDIR /app

# copy source code to /app folder
COPY . ./

RUN npm i
RUN npm run build
CMD ["npm", "run", "start-docker"]

EXPOSE 8000