# Croaker

## How to run

Requirements: Docker (with the Compose plugin). Nothing else.

```sh
docker compose up --build      # or: make run
```

Then open **http://localhost:3000** (`/` redirects to the `/new` feed).

A demo database is seeded on first start:

| email                | password      |
|----------------------|---------------|
| froggy@example.com   | `password123` |
| toad@example.com     | `password123` |
| newt@example.com     | `password123` |

You can also sign up with a new account. Croaks are limited to 280 characters
(`croakMaximumLength` in `server/config/global-config.json`, shared by the Mongoose
schema and the client form via `/api/v1/config/global`).

Stop with `Ctrl+C`, then `docker compose down -v` (or `make clean`) to remove the
containers, the database volume and the built image.

- Port already in use? `CROAKER_PORT=8080 docker compose up --build`
- Secrets: compose ships an obvious dev-only `JWT_SECRET`; override it with
  `JWT_SECRET=... docker compose up`. For running outside Docker, copy
  `.env.example` to `config.env` (the file the server reads) and fill it in.

### What the stack does

- `mongo` - MongoDB 6 (not published to the host; data in the `mongo-data` volume).
- `seed` - one-shot job (`scripts/seed.mjs`) that inserts demo users/croaks into an empty DB.
- `app` - Node 18 image: `tsc` compiles server + client TypeScript, Parcel 1 bundles the
  client into `dist/client/bundle.js`, and Express serves the Pug pages, the static
  client and the REST API (`/api/v1/users`, `/api/v1/croaks`).

### Quick API check

```sh
curl -c jar -H 'Content-Type: application/json' \
  -d '{"email":"froggy@example.com","password":"password123"}' \
  http://localhost:3000/api/v1/users/signin
curl -b jar -H 'Content-Type: application/json' -d '{"croakText":"Hello!"}' \
  http://localhost:3000/api/v1/croaks/croak
curl http://localhost:3000/api/v1/croaks/new/startingPoint/0
```

## About

A Twitter-like social network ("croaks" instead of tweets) written in TypeScript in
early 2023: Express + Mongoose + Pug on the server, a vanilla TypeScript MVC client with
Handlebars templates, bundled with Parcel. Features: sign up / sign in (JWT cookie),
posting croaks, feed with lazy loading, likes, profiles, following, and user/croak search.

## History

Croaker was written in 2023 by Dante Teles Ferreira while he was in high school, as a
student of the Técnico em Informática integrado course at IFBA Campus Seabra (2022–2024).
In 2026 it got a one-command Docker setup and a few small fixes to its original quirks
(the `/` route returning 404, a leftover page title, a 20-character croak limit, a server-side
length check that counted HTML-escaped characters, and the `package.json` author field).

The original code (February–April 2023) was written essentially by hand. AI assistance
was minimal, at most the occasional question to the early ChatGPT, and no AI agents or
coding agents were used; they did not exist yet.
