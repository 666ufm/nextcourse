# النشر عبر Docker على أي خادم (شريحة "النشر").
# يعتمد على output: "standalone" في next.config.ts.
#   docker build -t workshop-demo .
#   docker run -p 3000:3000 -e WEATHER_API_KEY=... workshop-demo

FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
