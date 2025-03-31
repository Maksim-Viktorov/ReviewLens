FROM node:20
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm install mongoose
RUN npm install --save-dev @types/mongoose
RUN npm install dotenv
RUN npm run build
EXPOSE 8080
CMD ["npm", "run", "start"] 
