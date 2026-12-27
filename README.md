# Outdoor Workout

An open source platform for finding outdoor workout areas, filtered by the facilities they offer.

> **Status:** early development. The database is set up; the API and map are not built yet.

## Planned for the first version

- Map of outdoor workout spots
- Filtering by facility (pull-up bars, dip bars, monkey bars, ...)
- Detail page for each spot

## Tech stack

- **Database:** PostgreSQL with PostGIS, using Drizzle ORM
- **API:** Express and TypeScript
- **Web:** React, TypeScript and Vite

## Project structure

```
apps/
  api/                 Express API
    src/db/schema.ts   Database schema
    src/db/seed.ts     Initial facility data
    drizzle/           Migrations
  web/                 React app
docker-compose.yml     Local database
```

## Getting started

You need Node.js, npm, Git and Docker with Docker Compose.

```bash
git clone <repository-url>
cd outdoor-workout
npm install
cp apps/server/.env.example apps/server/.env
docker compose up -d --wait
npm run db:migrate -w apps/server
npm run db:seed -w apps/server
npm run dev -w apps/client
```

The web app runs at http://localhost:5173 by default.

## Database

After editing `schema.ts`, create and apply a migration, then commit the generated files:

```bash
npm run db:generate -w apps/server
npm run db:migrate -w apps/server
```

To reset the database (**this deletes all local data**):

```bash
docker compose down -v
docker compose up -d --wait
npm run db:migrate -w apps/server
npm run db:seed -w apps/server
```

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first.

## License

Not chosen yet.