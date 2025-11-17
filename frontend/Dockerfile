FROM node:20-alpine
WORKDIR /app

# Copy manifests first for better caching
COPY package.json package-lock.json* ./

# Try ci if lockfile exists, else install
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# Copy the rest
COPY . .

EXPOSE 3000
CMD ["npm", "run", "dev"]
