# Build stage

FROM node:22-alpine AS build

WORKDIR /app

COPY  package*.json ./

RUN npm install

COPY . .

RUN npm run build

# Production Stage - We r creating this container so our image will be smaller using ./dist which is build of app/src and all

FROM node:22-alpine

WORKDIR /app

RUN npm i -g serve

ENV PATH="/usr/local/bin:$PATH"

COPY --from=build  /app/dist ./dist

EXPOSE 3000

CMD ["serve","-s","dist","-l","3000"]

# *- cmd - docker build -t react-client .
# *- cmd - docker run -p 5173:3000 react-client
