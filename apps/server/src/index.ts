import 'dotenv/config';
import express from 'express';
import { drizzle } from 'drizzle-orm/node-postgres';
import { facilities, spots, spotFacilities } from './db/schema';
import { eq } from 'drizzle-orm';

const PORT = 3000;

const app = express();
const db = drizzle(process.env.DATABASE_URL!);

app.get('/facilities', async (req, res) => {
	res.json(await db.select().from(facilities));
});

app.get('/spots', async (_req, res) => {
  const allSpots = await db.select().from(spots);
  const links = await db
    .select({ spotId: spotFacilities.spotId, name: facilities.name })
    .from(spotFacilities)
    .innerJoin(facilities, eq(spotFacilities.facilityId, facilities.id));

  res.json(allSpots.map((spot) => ({
    ...spot,
    facilities: links.filter((l) => l.spotId === spot.id).map((l) => l.name),
  })));
});

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));