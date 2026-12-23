import { db } from '#lib/server/db/index.ts';
import { businessProfile } from '#lib/server/db/schema.ts';
import { and, asc, eq } from 'drizzle-orm';
import {
	deriveInitials,
	deriveSchoolEmail,
	deriveWhatsappDigits,
	detectSchoolTier,
	extractAreaFromNotes,
	extractCategoryFromNotes,
	extractShortLocation,
	getSchoolPreset,
	getSchoolTierContent,
	hasStrongGoogleReviews,
	sanitizeExternalUrl,
	type SchoolPreset,
	type SchoolTier,
	type TierContent
} from '#lib/utils/school.ts';

export interface ActiveSchool {
	id: number;
	slug: string;
	name: string;
	initials: string;
	tier: SchoolTier;
	preset: SchoolPreset;
	categoryLabel: string;
	tagline: string;
	description: string;
	location: string;
	area: string;
	shortLocation: string;
	phone: string;
	whatsapp: string;
	email: string;
	website: string | null;
	hours: string;
	logoUrl: string | null;
	heroHeading: string;
	heroSubtext: string;
	rating: number | null;
	reviewsCount: number;
	hasStrongReviews: boolean;
	googleMapsUrl: string | null;
	isDemoDefault: boolean;
	content: TierContent;
}

type BusinessRow = typeof businessProfile.$inferSelect;

const DEFAULT_ROW = {
	id: 0,
	slug: 'savanna-ridge-academy',
	name: 'Savanna Ridge Academy',
	tagline: 'Nurturing Excellence. Rooted in Values.',
	description:
		'A welcoming Kenyan CBC school offering Pre-Primary, Primary & Junior School education — small classes, modern science & ICT labs, safe transport, and caring mentorship.',
	location: 'Kilimani, Nairobi',
	phone: '+254 712 345 678',
	whatsapp: '254712345678',
	email: 'admissions@savannaridge.sc.ke',
	website: null,
	websiteStatus: 'none',
	hours: 'Mon–Fri 7:30 AM–4:30 PM',
	chatbotName: 'Ridge',
	logoUrl: null,
	heroHeading: 'Quality Education\nBuilt for Tomorrow',
	heroSubtext:
		'A welcoming Kenyan CBC school in Kilimani, Nairobi offering small classes, dedicated teachers, modern labs, safe transport, and strong moral values.',
	niche: 'Education',
	subNiche: 'Primary & Junior School',
	reviewsCount: 48,
	rating: 4.8,
	googleMapsUrl: 'https://maps.google.com/?q=Kilimani+Nairobi+Kenya',
	notes: 'Category: Primary school • Area: Kilimani',
	isActive: true,
	createdAt: null,
	updatedAt: null
} satisfies BusinessRow;

/**
 * Ignores generic e-commerce boilerplate written by older dimencity-lab imports
 * (e.g. "Delivered Fast", "Order directly from...", "Genuine Service & Fast Inquiry")
 * so school demo pages always render authentic academic copy.
 */
function cleanSchoolCopy(value: string | null | undefined, fallback: string): string {
	const trimmed = value?.trim();
	if (!trimmed) return fallback;
	if (
		/delivered fast|order directly from|genuine service & fast inquiry|quality service & fast orders|browse offerings, delivery details|view offerings, delivery options/i.test(
			trimmed
		)
	) {
		return fallback;
	}
	return trimmed;
}

function mapRow(row: BusinessRow, isDemoDefault = false): ActiveSchool {
	const name = row.name?.trim() || DEFAULT_ROW.name;
	const slug = row.slug?.trim() || DEFAULT_ROW.slug;
	const location = row.location?.trim() || 'Nairobi, Kenya';
	const noteArea = extractAreaFromNotes(row.notes);
	const shortLocation = extractShortLocation(location, row.notes);
	const area = noteArea || shortLocation;
	const tier = detectSchoolTier({
		name,
		subNiche: row.subNiche,
		notes: row.notes,
		tagline: row.tagline,
		description: row.description
	});
	const content = getSchoolTierContent(tier, name, shortLocation);
	const preset = getSchoolPreset(slug, tier);

	const phone = row.phone?.trim() || DEFAULT_ROW.phone;
	const whatsapp = row.whatsapp?.trim()
		? deriveWhatsappDigits(row.whatsapp)
		: row.phone?.trim()
			? deriveWhatsappDigits(row.phone)
			: DEFAULT_ROW.whatsapp;
	const email = row.email?.trim() || deriveSchoolEmail(name);
	const rawCategory = row.subNiche?.trim() || extractCategoryFromNotes(row.notes);
	const rating =
		typeof row.rating === 'number' && Number.isFinite(row.rating) && row.rating > 0
			? Math.min(5, Math.round(row.rating * 10) / 10)
			: null;
	const reviewsCount =
		typeof row.reviewsCount === 'number' && row.reviewsCount > 0 ? Math.floor(row.reviewsCount) : 0;

	return {
		id: row.id,
		slug,
		name,
		initials: deriveInitials(name),
		tier,
		preset,
		categoryLabel: rawCategory || content.badgeLabel,
		tagline: cleanSchoolCopy(row.tagline, content.defaultTagline),
		description: cleanSchoolCopy(row.description, content.defaultDescription),
		location,
		area,
		shortLocation,
		phone,
		whatsapp,
		email,
		website: sanitizeExternalUrl(row.website),
		hours: row.hours?.trim() || content.defaultHours,
		logoUrl: sanitizeExternalUrl(row.logoUrl),
		heroHeading: cleanSchoolCopy(row.heroHeading, content.defaultHeroHeading),
		heroSubtext: cleanSchoolCopy(row.heroSubtext, content.defaultHeroSubtext),
		rating,
		reviewsCount,
		hasStrongReviews: hasStrongGoogleReviews(rating, reviewsCount),
		googleMapsUrl: sanitizeExternalUrl(row.googleMapsUrl),
		isDemoDefault,
		content
	};
}

export const DEFAULT_SCHOOL: ActiveSchool = mapRow(DEFAULT_ROW, true);

const CACHE_TTL_MS = 60_000;
let cachedActive: { value: ActiveSchool; expiresAt: number } | null = null;
const slugCache = new Map<string, { value: ActiveSchool | null; expiresAt: number }>();

const BASE_SELECT_FIELDS = {
	id: businessProfile.id,
	slug: businessProfile.slug,
	name: businessProfile.name,
	tagline: businessProfile.tagline,
	description: businessProfile.description,
	location: businessProfile.location,
	phone: businessProfile.phone,
	whatsapp: businessProfile.whatsapp,
	email: businessProfile.email,
	website: businessProfile.website,
	websiteStatus: businessProfile.websiteStatus,
	hours: businessProfile.hours,
	chatbotName: businessProfile.chatbotName,
	logoUrl: businessProfile.logoUrl,
	heroHeading: businessProfile.heroHeading,
	heroSubtext: businessProfile.heroSubtext,
	niche: businessProfile.niche,
	reviewsCount: businessProfile.reviewsCount,
	rating: businessProfile.rating,
	googleMapsUrl: businessProfile.googleMapsUrl,
	notes: businessProfile.notes,
	isActive: businessProfile.isActive,
	createdAt: businessProfile.createdAt,
	updatedAt: businessProfile.updatedAt
};

const SELECT_FIELDS = {
	...BASE_SELECT_FIELDS,
	subNiche: businessProfile.subNiche
};

let subNicheColumnMissingUntil = 0;

function isMissingSubNicheError(err: unknown): boolean {
	const text = err instanceof Error ? `${err.message} ${String((err as { cause?: unknown }).cause ?? '')}` : String(err);
	return text.includes('sub_niche') && (text.includes('does not exist') || text.includes('42703'));
}

async function queryProfiles(
	build: (fields: typeof SELECT_FIELDS | typeof BASE_SELECT_FIELDS) => Promise<Array<Partial<BusinessRow> & { id: number; slug: string; name: string }>>
): Promise<BusinessRow[]> {
	const now = Date.now();
	const tryWithSubNiche = now >= subNicheColumnMissingUntil;
	if (tryWithSubNiche) {
		try {
			const rows = await build(SELECT_FIELDS);
			return rows as BusinessRow[];
		} catch (err) {
			if (!isMissingSubNicheError(err)) throw err;
			// Cache fallback for 5 minutes so unmigrated production DBs don't spam error logs
			subNicheColumnMissingUntil = now + 5 * 60_000;
		}
	}
	const fallbackRows = await build(BASE_SELECT_FIELDS);
	return fallbackRows.map((r) => ({ ...r, subNiche: null })) as BusinessRow[];
}

function isConfiguredDatabase(): boolean {
	const url = process.env.DATABASE_URL ?? '';
	return Boolean(url) && !url.includes('user:password@host:port');
}

export async function getActiveSchoolProfile(): Promise<ActiveSchool> {
	const now = Date.now();
	if (cachedActive && now < cachedActive.expiresAt) {
		return cachedActive.value;
	}

	if (!isConfiguredDatabase()) {
		return DEFAULT_SCHOOL;
	}

	try {
		const [active] = await queryProfiles((fields) =>
			db
				.select(fields)
				.from(businessProfile)
				.where(and(eq(businessProfile.isActive, true), eq(businessProfile.niche, 'Education')))
				.limit(1)
		);

		if (active) {
			const mapped = mapRow(active);
			cachedActive = { value: mapped, expiresAt: now + CACHE_TTL_MS };
			return mapped;
		}

		const [first] = await queryProfiles((fields) =>
			db
				.select(fields)
				.from(businessProfile)
				.where(eq(businessProfile.niche, 'Education'))
				.orderBy(asc(businessProfile.id))
				.limit(1)
		);

		if (first) {
			const mapped = mapRow(first);
			cachedActive = { value: mapped, expiresAt: now + CACHE_TTL_MS };
			return mapped;
		}
	} catch (err) {
		console.error('Failed to load active Education profile, using DEFAULT_SCHOOL:', err);
	}

	return DEFAULT_SCHOOL;
}

export async function getSchoolBySlug(slug: string): Promise<ActiveSchool | null> {
	const normalized = slug.trim().toLowerCase();
	if (!normalized) return null;

	const now = Date.now();
	const cached = slugCache.get(normalized);
	if (cached && now < cached.expiresAt) {
		return cached.value;
	}

	if (!isConfiguredDatabase()) {
		return normalized === DEFAULT_SCHOOL.slug ? DEFAULT_SCHOOL : null;
	}

	try {
		const [row] = await queryProfiles((fields) =>
			db
				.select(fields)
				.from(businessProfile)
				.where(eq(businessProfile.slug, normalized))
				.limit(1)
		);

		const mapped = row ? mapRow(row) : null;
		slugCache.set(normalized, { value: mapped, expiresAt: now + CACHE_TTL_MS });
		return mapped;
	} catch (err) {
		console.error(`Failed to load school profile for slug "${normalized}":`, err);
		if (normalized === DEFAULT_SCHOOL.slug) return DEFAULT_SCHOOL;
		return null;
	}
}
