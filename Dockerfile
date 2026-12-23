FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package.json server.js index.html app.js styles.css manifest.webmanifest favicon.svg sw.js manus-routes.json ./
COPY src ./src
COPY assets ./assets
EXPOSE 3000
CMD ["npm", "start"]
