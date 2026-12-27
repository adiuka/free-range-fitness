import 'dotenv/config';
import express from 'express';
import { drizzle } from 'drizzle-orm/node-postgres';
import { facilities, spots } from './db/schema';

const PORT = 3000;

const app = express();
const db = drizzle(process.env.DATABASE_URL!);

app.get('/facilities', async (req, res) => {
	res.json(await db.select().from(facilities));
});

app.get('/sports', async (req, res) => {
	res.json(await db.select().from(spots));
});

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));