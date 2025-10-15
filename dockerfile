 # ---- Build stage ----
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./
RUN npm install

# Copy source code and build
COPY . .
RUN npm run build

# ---- Serve stage ----
FROM nginx:alpine

# Copy build output from Vite to nginx html folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Optional: custom nginx config for single-page app routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

