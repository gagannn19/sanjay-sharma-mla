# One Cloud Run service: the static website + gallery API + protected sync endpoint.
FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production

COPY server/package.json server/package-lock.json server/
RUN cd server && npm ci --omit=dev && npm cache clean --force

COPY server/src server/src
COPY server/scripts server/scripts
COPY index.html ./
COPY css css
COPY js js
COPY images images
COPY videos videos

USER node
EXPOSE 8080
CMD ["node", "server/src/index.js"]
