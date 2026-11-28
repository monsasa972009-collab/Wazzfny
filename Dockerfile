FROM node:22-slim
WORKDIR /app
COPY . .
ENV PORT=8080 DATA_DIR=/data
CMD ["node","server.mjs"]
