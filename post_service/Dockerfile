FROM node:21-alpine AS builder

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./

RUN npm install

# Bundle app source
COPY . .

RUN npx sequelize-cli db:seed:all


EXPOSE 50053
CMD [ "node","--env-file=.env","--watch","server.js" ]
