import { bigint, geometry, index, integer, pgTable, primaryKey, text, timestamp } from "drizzle-orm/pg-core";

export const spots = pgTable('spots', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: text().notNull(),
	description: text(),
	location: geometry({ type: "point", mode: "xy", srid: 4326 }).notNull(),
	osmId: bigint('osm_id', { mode: 'number' }).unique(),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index('spots_location_idx').using('gist', t.location)]);

export const facilities = pgTable('facilities', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	slug: text().notNull().unique(),
	name: text().notNull(),
});

export const spotFacilities = pgTable('spot_facilities', {
	spotId: integer('spot_id').notNull().references(() => spots.id, { onDelete: 'cascade'}),
	facilityId: integer('facility_id').notNull().references(() => facilities.id, { onDelete: 'cascade'}),
}, (t) => [primaryKey({ columns: [t.spotId, t.facilityId] })]);