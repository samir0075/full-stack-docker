
# Alpine Image node ki

FROM node:22-alpine

# Inside Linux need to have a folder which we name as app

WORKDIR /app

# * - All directory whose name start with package    ,  ./ - in current working directory

COPY package*.json ./

# Instead of copying node_modules we copied package so we do npm install

RUN npm install

#  Copy all things from working dir to current directory apart from the things we have in cureent dir

COPY . .

# Expose port to all

EXPOSE 4000

CMD [ "npm","start" ]


# we will build in terminal -  .(dot) - means directory

# *- cmd - docker build -t express-server .
# *- cmd - docker run -p 4000:4000 express-server
