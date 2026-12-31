import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { sql } from 'drizzle-orm/sql';
import { facilities, spots, spotFacilities } from './schema';


const db = drizzle(process.env.DATABASE_URL!);

await db.insert(facilities).values([
	{ slug: 'pull-up-bar', name: 'Pull-up Bar' },
	{ slug: 'dip-bars', name: 'Dip Bars' },
	{ slug: 'monkey-bars', name: 'Monkey Bars' },
]).onConflictDoNothing();

const testSpots = [
	{ name: 'Test spot A', lng: 12.568, lat: 55.676, slugs: ['pull-up-bar', 'dip-bars'] },
  { name: 'Test spot B', lng: 12.59, lat: 55.69, slugs: ['monkey-bars'] },
];

const allFacilities = await db.select().from(facilities);

if ((await db.$count(spots)) === 0) {
  for (const { name, lng, lat, slugs } of testSpots) {
    const [spot] = await db.insert(spots)
      .values({ name, location: sql`ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)` })
      .returning();

    await db.insert(spotFacilities).values(
      allFacilities
        .filter((f) => slugs.includes(f.slug))
        .map((f) => ({ spotId: spot.id, facilityId: f.id })),
    );
  }
}

await db.$client.end();