import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { facilities } from './schema';

const db = drizzle(process.env.DATABASE_URL!);

await db.insert(facilities).values([
	{ slug: 'pull-up-bar', name: 'Pull-up Bar' },
	{ slug: 'dip-bars', name: 'Dip Bars' },
	{ slug: 'monkey-bars', name: 'Monkey Bars' },
]).onConflictDoNothing();

await db.$client.end();