FROM node:22-alpine AS builder
RUN apk upgrade --no-cache

RUN apk add --no-cache git

RUN git clone https://github.com/Old-Lai/chtelectricllc.com.git /app

WORKDIR /app
RUN npm ci
RUN npm run build

FROM nginx:mainline-alpine AS production
RUN apk upgrade --no-cache
COPY --from=builder /app/dist /usr/share/nginx/html
RUN rm /etc/nginx/conf.d/default.conf
COPY --from=builder /app/nginx.conf /etc/nginx/conf.d/app.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]