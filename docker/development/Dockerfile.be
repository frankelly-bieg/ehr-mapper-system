FROM node:24.5.0-alpine

WORKDIR /app

COPY ehr-be/package*.json ./
COPY ehr-be/prisma ./prisma

RUN apk add --no-cache openssl

RUN npm install
RUN npx prisma generate

# Copy the rest of the backend source code
COPY ehr-be/ .

EXPOSE 3000
CMD ["npm", "run", "start:dev"]
