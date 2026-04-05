FROM node:20-alpine

WORKDIR /usr/src/app

COPY package.json ./
# If package-lock isn't generated yet it might fail, better to use npm install
# COPY package-lock.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
