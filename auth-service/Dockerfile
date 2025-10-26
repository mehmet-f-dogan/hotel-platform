# 1. Base image
FROM node:20-alpine

# 2. Set working directory
WORKDIR /usr/src/app

# 3. Copy package files and install deps
COPY package*.json ./
RUN npm ci --only=production

# 4. Copy source code
COPY . .

# 5. Build TypeScript (if applicable)
RUN npm run build

# 6. Expose port
ARG PORT=3000
ENV PORT=${PORT}
EXPOSE ${PORT}

# 7. Start app
CMD ["node", "dist/main.js"]
