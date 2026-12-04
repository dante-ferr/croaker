# Croaker (2023) - pinned to Node 18, the version the project was written for
# (it relies on `import ... assert { type: "json" }`, removed in Node 22).

# ---- build stage: compile TS (server + client) and bundle the client with Parcel 1
FROM node:18-bullseye AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY client/package.json client/package.json
COPY server/package.json server/package.json
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build && npm prune --omit=dev --no-audit --no-fund

# ---- runtime stage
FROM node:18-bullseye-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/client ./client
COPY --from=build /app/server ./server
COPY --from=build /app/scripts ./scripts
EXPOSE 3000
CMD ["node", "dist/server/server.js"]
