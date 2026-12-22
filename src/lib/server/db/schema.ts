import {
	boolean,
	integer,
	pgSchema,
	pgTable,
	real,
	serial,
	text,
	timestamp
} from 'drizzle-orm/pg-core';

// Niche-isolated PostgreSQL schema inside the unified dimencity-lab Neon database.
// `business_profile` lives in `public` and is owned/managed by dimencity-lab.
export const acadKeSchema = pgSchema('acad_ke');

// Shared multi-niche table owned by dimencity-lab (`public.business_profile`)
export const businessProfile = pgTable('business_profile', {
	id: serial('id').primaryKey(),
	slug: text('slug').notNull().unique(),
	name: text('name').notNull(),
	tagline: text('tagline'),
	description: text('description'),
	location: text('location'),
	phone: text('phone'),
	whatsapp: text('whatsapp'),
	email: text('email'),
	website: text('website'),
	websiteStatus: text('website_status').default('none'),
	hours: text('hours'),
	chatbotName: text('chatbot_name'),
	logoUrl: text('logo_url'),
	heroHeading: text('hero_heading'),
	heroSubtext: text('hero_subtext'),
	niche: text('niche').default('Education'),
	subNiche: text('sub_niche'),
	reviewsCount: integer('reviews_count').default(0),
	rating: real('rating'),
	googleMapsUrl: text('google_maps_url'),
	notes: text('notes'),
	isActive: boolean('is_active').default(false),
	createdAt: timestamp('created_at').defaultNow(),
	updatedAt: timestamp('updated_at').defaultNow()
});
