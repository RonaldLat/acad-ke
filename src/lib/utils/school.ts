export type SchoolTier =
	| 'ecde'
	| 'primary'
	| 'junior_secondary'
	| 'secondary'
	| 'international'
	| 'training';

export const MIN_STRONG_RATING = 4.0;
export const MIN_STRONG_REVIEWS = 5;

export function hasStrongGoogleReviews(
	rating: number | null | undefined,
	reviewsCount: number | null | undefined
): boolean {
	return (
		typeof rating === 'number' &&
		Number.isFinite(rating) &&
		rating >= MIN_STRONG_RATING &&
		typeof reviewsCount === 'number' &&
		Number.isFinite(reviewsCount) &&
		reviewsCount >= MIN_STRONG_REVIEWS
	);
}

export type SchoolIconName =
	| 'graduation-cap'
	| 'book-open'
	| 'flask'
	| 'laptop'
	| 'trophy'
	| 'bus'
	| 'shield-check'
	| 'users'
	| 'clock'
	| 'map-pin'
	| 'phone'
	| 'mail'
	| 'message-circle'
	| 'star'
	| 'calendar'
	| 'check-circle'
	| 'sparkles'
	| 'heart'
	| 'award'
	| 'music'
	| 'globe'
	| 'arrow-right'
	| 'external-link'
	| 'menu'
	| 'x'
	| 'compass'
	| 'wallet'
	| 'utensils'
	| 'library'
	| 'chevron-down';

export interface SchoolPreset {
	id: string;
	label: string;
	brand950: string;
	brand900: string;
	brand800: string;
	brand700: string;
	brand100: string;
	brand50: string;
	accent: string;
	accentLight: string;
	accentDark: string;
	accentTextOnBrand: string;
	accentSoft: string;
	surface: string;
	surfaceWarm: string;
}

export interface ProgramItem {
	code: string;
	title: string;
	subtitle: string;
	description: string;
	highlights: string[];
	icon: SchoolIconName;
}

export interface GalleryItem {
	src: string;
	alt: string;
	title: string;
	caption: string;
	tag: string;
}

export interface TestimonialItem {
	initials: string;
	name: string;
	role: string;
	text: string;
}

export interface EventItem {
	day: string;
	month: string;
	title: string;
	detail: string;
}

export interface FaqItem {
	q: string;
	a: string;
}

export interface TierContent {
	tier: SchoolTier;
	badgeLabel: string;
	curriculumLabel: string;
	heroImage: string;
	heroImageAlt: string;
	defaultTagline: string;
	defaultDescription: string;
	defaultHeroHeading: string;
	defaultHeroSubtext: string;
	defaultHours: string;
	stats: Array<{ icon: SchoolIconName; value: string; label: string }>;
	principal: {
		name: string;
		role: string;
		quote: string;
		message: string;
	};
	programsHeading: string;
	programsSubheading: string;
	programs: ProgramItem[];
	clubs: Array<{ icon: SchoolIconName; label: string }>;
	whyChoose: Array<{ icon: SchoolIconName; title: string; desc: string }>;
	admissionSteps: Array<{ step: string; title: string; desc: string }>;
	gradeOptions: string[];
	feeNote: string;
	events: EventItem[];
	testimonials: TestimonialItem[];
	gallery: GalleryItem[];
	faqs: FaqItem[];
}

export const SCHOOL_PRESETS: SchoolPreset[] = [
	{
		id: 'savanna-navy',
		label: 'Classic Navy & Gold',
		brand950: '#071324',
		brand900: '#0d2240',
		brand800: '#163560',
		brand700: '#1e467c',
		brand100: '#e6eef8',
		brand50: '#f3f7fc',
		accent: '#c48a18',
		accentLight: '#e0a938',
		accentDark: '#9e6c0e',
		accentTextOnBrand: '#f4c762',
		accentSoft: '#fdf6e4',
		surface: '#fbfbf9',
		surfaceWarm: '#f3f1eb'
	},
	{
		id: 'highland-forest',
		label: 'Highland Forest & Amber',
		brand950: '#071d17',
		brand900: '#0e3228',
		brand800: '#174b3d',
		brand700: '#216351',
		brand100: '#e4f0ec',
		brand50: '#f2f7f5',
		accent: '#c27816',
		accentLight: '#df962f',
		accentDark: '#995c0c',
		accentTextOnBrand: '#f5be63',
		accentSoft: '#fdf4e6',
		surface: '#fbfbf8',
		surfaceWarm: '#f2f1ea'
	},
	{
		id: 'rift-maroon',
		label: 'Heritage Maroon & Gold',
		brand950: '#220912',
		brand900: '#3d1020',
		brand800: '#5a1930',
		brand700: '#742340',
		brand100: '#f6e7ec',
		brand50: '#fbf3f5',
		accent: '#bd8a20',
		accentLight: '#dab04c',
		accentDark: '#946a14',
		accentTextOnBrand: '#f0ca6c',
		accentSoft: '#fcf6e6',
		surface: '#fcfbf9',
		surfaceWarm: '#f4efe9'
	},
	{
		id: 'coastal-teal',
		label: 'Coastal Teal & Terracotta',
		brand950: '#061c22',
		brand900: '#0c333d',
		brand800: '#144c59',
		brand700: '#1c6373',
		brand100: '#e3f0f3',
		brand50: '#f1f7f8',
		accent: '#c15430',
		accentLight: '#dc6f49',
		accentDark: '#9a3e20',
		accentTextOnBrand: '#f5a587',
		accentSoft: '#fdefea',
		surface: '#fcfbf9',
		surfaceWarm: '#f4f0ea'
	},
	{
		id: 'acacia-indigo',
		label: 'Acacia Indigo & Ochre',
		brand950: '#0e1129',
		brand900: '#191f48',
		brand800: '#27306b',
		brand700: '#35418b',
		brand100: '#e9ebf7',
		brand50: '#f4f5fb',
		accent: '#c4831b',
		accentLight: '#e1a137',
		accentDark: '#9a640f',
		accentTextOnBrand: '#f5c46a',
		accentSoft: '#fdf5e6',
		surface: '#fbfbfc',
		surfaceWarm: '#f2f1f5'
	}
];

export function slugify(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function deriveInitials(name: string): string {
	const words = name
		.trim()
		.replace(/\b(the|of|and|in|at|st\.?|school|academy|ltd)\b/gi, ' ')
		.split(/\s+/)
		.filter((w) => w.length > 0);
	const source = words.length > 0 ? words : name.trim().split(/\s+/).filter(Boolean);
	return (
		source
			.slice(0, 2)
			.map((w) => w[0])
			.join('')
			.toUpperCase() || 'SR'
	);
}

export function deriveSchoolEmail(schoolName: string): string {
	const domainBase = schoolName
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '')
		.slice(0, 24);
	return `admissions@${domainBase || 'savannaridge'}.sc.ke`;
}

export function deriveWhatsappDigits(phone: string): string {
	const digits = phone.replace(/\D/g, '');
	if (!digits) return '';
	if (digits.startsWith('0') && digits.length >= 9) {
		return `254${digits.slice(1)}`;
	}
	if (digits.startsWith('7') && digits.length === 9) {
		return `254${digits}`;
	}
	if (digits.startsWith('1') && digits.length === 9) {
		return `254${digits}`;
	}
	return digits;
}

export function formatTelHref(phone: string): string {
	const cleaned = phone.replace(/[^\d+]/g, '');
	return cleaned ? `tel:${cleaned}` : '#contact';
}

export function buildWhatsappHref(whatsappDigits: string, message: string): string {
	const digits = deriveWhatsappDigits(whatsappDigits);
	if (!digits) return '#contact';
	return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function sanitizeExternalUrl(url: string | null | undefined): string | null {
	if (!url) return null;
	const trimmed = url.trim();
	if (!trimmed) return null;
	if (/^https?:\/\//i.test(trimmed)) return trimmed;
	if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) return `https://${trimmed}`;
	return null;
}

export function extractCategoryFromNotes(notes: string | null | undefined): string {
	if (!notes) return '';
	const match = notes.match(/Category:\s*([^•|]+)/i);
	return match?.[1]?.trim() ?? '';
}

export function extractAreaFromNotes(notes: string | null | undefined): string {
	if (!notes) return '';
	const match = notes.match(/Area:\s*([^•|]+)/i);
	return match?.[1]?.replace(/\bConstituency\b/gi, '').trim() ?? '';
}

export function extractShortLocation(location: string | null | undefined, notes?: string | null): string {
	const raw = (location ?? '').trim();
	const noteArea = extractAreaFromNotes(notes);
	const city =
		raw
			.split(',')[0]
			.replace(/\bKenya\b/gi, '')
			.trim() || 'Nairobi';
	if (noteArea && !city.toLowerCase().includes(noteArea.toLowerCase())) {
		return `${noteArea}, ${city}`;
	}
	return city;
}

export function detectSchoolTier(input: {
	name?: string | null;
	subNiche?: string | null;
	notes?: string | null;
	tagline?: string | null;
	description?: string | null;
}): SchoolTier {
	const structured = (input.subNiche ?? '').trim().toLowerCase();
	if (structured) {
		if (/international|igcse|cambridge|british|ib\b/.test(structured)) return 'international';
		if (/college|training|driving|institute|tvet|polytechnic|university|vocational/.test(structured)) {
			return 'training';
		}
		if (/junior\s*secondary|junior\s*school|\bjss\b/.test(structured) && !/primary/.test(structured)) {
			return 'junior_secondary';
		}
		if (/secondary|high\s*school|senior\s*school|boarding/.test(structured)) return 'secondary';
		if (/kindergarten|ecde|pre[\s-]*school|preschool|nursery|montessori|day\s*care|playgroup/.test(structured)) {
			return 'ecde';
		}
		if (/primary/.test(structured)) return 'primary';
	}

	const blob = [input.name, input.subNiche, extractCategoryFromNotes(input.notes), input.tagline, input.description]
		.filter(Boolean)
		.join(' ')
		.toLowerCase();

	if (/\b(international|igcse|british\s*curriculum|ib\s*world|american\s*curriculum|cambridge)\b/.test(blob)) {
		return 'international';
	}
	if (
		/\b(kindergarten|pre[\s-]*school|preschool|nursery|montessori|day\s*care|daycare|playgroup|ecde|ecd|early\s*years|baby\s*class)\b/.test(
			blob
		)
	) {
		return 'ecde';
	}
	if (/\b(driving\s*school|college|institute|polytechnic|university|tvet|vocational|training\s*cent(re|er)|tuition|music\s*school|coding\s*school|aviation)\b/.test(blob)) {
		return 'training';
	}
	if (/\b(junior\s*secondary|junior\s*school|\bjss\b)\b/.test(blob) && !/\b(primary|academy|prep)\b/.test(blob)) {
		return 'junior_secondary';
	}
	if (/\b(high\s*school|secondary|senior\s*school|girls\s*school|boys\s*school|boarding\s*school)\b/.test(blob)) {
		return 'secondary';
	}
	return 'primary';
}

function hashString(input: string): number {
	let hash = 0;
	for (let i = 0; i < input.length; i++) {
		hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
	}
	return hash;
}

export function getSchoolPreset(slug: string, tier: SchoolTier): SchoolPreset {
	const defaultByTier: Record<SchoolTier, string> = {
		ecde: 'coastal-teal',
		primary: 'highland-forest',
		junior_secondary: 'acacia-indigo',
		secondary: 'rift-maroon',
		international: 'savanna-navy',
		training: 'acacia-indigo'
	};

	const h = hashString(`${slug}:${tier}`);
	// Always pick a deterministic preset per slug so each school feels distinct
	if (slug === 'savanna-ridge-academy') {
		return SCHOOL_PRESETS.find((p) => p.id === 'savanna-navy') ?? SCHOOL_PRESETS[0];
	}

	const preferred = SCHOOL_PRESETS.find((p) => p.id === defaultByTier[tier]);
	// Use tier-aligned preset ~40% of the time, deterministic rotation across all 5 otherwise
	if (h % 5 === 0 && preferred) {
		return preferred;
	}
	return SCHOOL_PRESETS[h % SCHOOL_PRESETS.length];
}

export function buildPresetStyleVars(preset: SchoolPreset): string {
	return [
		`--brand-950: ${preset.brand950}`,
		`--brand-900: ${preset.brand900}`,
		`--brand-800: ${preset.brand800}`,
		`--brand-700: ${preset.brand700}`,
		`--brand-100: ${preset.brand100}`,
		`--brand-50: ${preset.brand50}`,
		`--accent: ${preset.accent}`,
		`--accent-light: ${preset.accentLight}`,
		`--accent-dark: ${preset.accentDark}`,
		`--accent-on-brand: ${preset.accentTextOnBrand}`,
		`--accent-soft: ${preset.accentSoft}`,
		`--surface: ${preset.surface}`,
		`--surface-warm: ${preset.surfaceWarm}`
	].join('; ');
}

const SHARED_GALLERY: GalleryItem[] = [
	{
		src: '/images/hero-campus.webp',
		alt: 'Kenyan students walking along green sunlit school grounds',
		title: 'Main School Compound',
		caption: 'Safe, leafy grounds designed for focused learning and joyful breaks.',
		tag: 'Grounds'
	},
	{
		src: '/images/academics-classroom.webp',
		alt: 'Kenyan students learning together with a teacher in a bright classroom',
		title: 'Interactive Classrooms',
		caption: 'Small, well-lit classes that encourage teamwork, curiosity, and confidence.',
		tag: 'Academics'
	},
	{
		src: '/images/science-lab.webp',
		alt: 'Kenyan students doing experiments inside a modern science laboratory',
		title: 'Modern Science Lab',
		caption: 'Hands-on practical experiments building strong foundations in STEM.',
		tag: 'STEM'
	},
	{
		src: '/images/campus-library.webp',
		alt: 'Students studying in a sunlit wooden school library',
		title: 'Resource Library',
		caption: 'Curated Kenyan curriculum readers, encyclopaedias, and quiet study corners.',
		tag: 'Library'
	},
	{
		src: '/images/campus-ict.webp',
		alt: 'Kenyan students coding and practicing digital literacy on laptops',
		title: 'ICT & Digital Lab',
		caption: 'Guided computer literacy, typing, and beginner coding from an early age.',
		tag: 'Digital'
	},
	{
		src: '/images/campus-sports.webp',
		alt: 'Kenyan students playing football on a green school field',
		title: 'Sports & Athletics Field',
		caption: 'Football, athletics, netball, and swimming partnerships for whole-child growth.',
		tag: 'Sports'
	},
	{
		src: '/images/hero-ecde.webp',
		alt: 'Young Kenyan kindergarten children playing with wooden learning blocks and their teacher',
		title: 'Early Years Wing',
		caption: 'Play-based Montessori and CBC pre-primary rooms built for ages 2 to 6.',
		tag: 'Early Years'
	}
];

export function getSchoolTierContent(
	tier: SchoolTier,
	schoolName: string,
	location: string
): TierContent {
	const area = extractShortLocation(location);

	if (tier === 'ecde') {
		return {
			tier,
			badgeLabel: 'ECDE & Early Years',
			curriculumLabel: 'Play-Based CBC & Montessori',
			heroImage: '/images/hero-ecde.webp',
			heroImageAlt: `Young learners enjoying a bright classroom at ${schoolName}`,
			defaultTagline: 'Warm Beginnings. Curious Minds.',
			defaultDescription: `${schoolName} in ${area} offers a safe, nurturing early childhood environment where young learners grow through play, care, and structured CBC foundations.`,
			defaultHeroHeading: 'Where Little Learners\nBloom with Joy',
			defaultHeroSubtext: `A warm, secure daycare, playgroup, and pre-primary school in ${area} blending loving care, play-based discovery, and strong CBC foundations.`,
			defaultHours: 'Mon–Fri 7:00 AM–5:00 PM',
			stats: [
				{ icon: 'heart', value: '1:8', label: 'Caregiver Ratio' },
				{ icon: 'shield-check', value: '100%', label: 'CCTV & Safe Gate' },
				{ icon: 'utensils', value: 'Fresh', label: 'Balanced Meals' },
				{ icon: 'bus', value: 'Safe', label: 'Door-to-Door Van' }
			],
			principal: {
				name: 'Madam Wanjiru Mwangi',
				role: 'Headteacher & Early Years Lead',
				quote: 'Every child deserves to feel safe, seen, and excited to walk through the gate every morning.',
				message: `At ${schoolName}, we partner closely with parents in ${area} during the most formative years of a child's life. Through sensory play, phonics, music, outdoor exploration, and loving routines, we help every little learner build confidence for Grade 1 and beyond.`
			},
			programsHeading: 'Early Years Stages',
			programsSubheading: 'Age-appropriate classrooms designed for movement, discovery, and joyful school readiness.',
			programs: [
				{
					code: 'Ages 1.5–3',
					title: 'Daycare & Playgroup',
					subtitle: 'Warm care & sensory discovery',
					description: 'Gentle daily routines with music, storytelling, fine-motor play, rest time, and attentive child-minders.',
					highlights: ['Small warm cohorts', 'Daily parent photo updates', 'Nutritious snacks & nap room'],
					icon: 'heart'
				},
				{
					code: 'Ages 3–4',
					title: 'PP1 — Pre-Primary 1',
					subtitle: 'Phonics, numeracy & social skills',
					description: 'Hands-on CBC learning activities introducing letter sounds, counting, sharing, creativity, and Swahili songs.',
					highlights: ['Montessori learning materials', 'Outdoor play every session', 'Speech & confidence building'],
					icon: 'sparkles'
				},
				{
					code: 'Ages 4–6',
					title: 'PP2 — Pre-Primary 2',
					subtitle: 'Confident Grade 1 readiness',
					description: 'Structured early reading, writing, number concepts, environmental discovery, and joyful group projects.',
					highlights: ['Early reading fluency', 'Gentle CBC assessments', 'Smooth Grade 1 transition'],
					icon: 'book-open'
				}
			],
			clubs: [
				{ icon: 'music', label: 'Music & Movement' },
				{ icon: 'sparkles', label: 'Art & Craft' },
				{ icon: 'book-open', label: 'Storytime & Phonics' },
				{ icon: 'trophy', label: 'Mini Sports & Play' },
				{ icon: 'heart', label: 'Cooking & Life Skills' },
				{ icon: 'globe', label: 'Swahili & French Songs' }
			],
			whyChoose: [
				{
					icon: 'shield-check',
					title: 'Child-Safe Compound',
					desc: 'Controlled gate pickup policy, padded play areas, hygienic washrooms, and vetted, caring staff.'
				},
				{
					icon: 'utensils',
					title: 'Freshly Prepared Meals',
					desc: 'Balanced Kenyan breakfast uji, mid-morning fruit, and warm lunches cooked daily in a clean kitchen.'
				},
				{
					icon: 'users',
					title: 'Close Parent Updates',
					desc: 'Regular WhatsApp communication, termly developmental reports, and welcoming open-door check-ins.'
				},
				{
					icon: 'bus',
					title: 'Reliable Transport',
					desc: 'Seat-belted school vans covering key estates around ' + area + ' with a female matron on board.'
				}
			],
			admissionSteps: [
				{ step: '01', title: 'Book a Visit', desc: 'Tour our classrooms and meet the teachers with your little one.' },
				{ step: '02', title: 'Submit Details', desc: 'Share child’s birth certificate copy, immunization card & emergency contacts.' },
				{ step: '03', title: 'Gentle Settling-In', desc: 'Choose your start term and enjoy a supportive first week transition.' }
			],
			gradeOptions: ['Daycare (1.5–2 yrs)', 'Playgroup (2–3 yrs)', 'PP1 (3–4 yrs)', 'PP2 (4–6 yrs)'],
			feeNote: 'Flexible termly fee plans payable via M-Pesa Paybill, with sibling discounts available on request.',
			events: [
				{ day: '14', month: 'JAN', title: 'Term 1 Opening & Meet-the-Teacher', detail: 'Warm welcome morning for new and returning families.' },
				{ day: '22', month: 'FEB', title: 'Parents Coffee & Playday', detail: 'See Montessori stations in action and meet other parents.' },
				{ day: '03', month: 'APR', title: 'Term 1 Mini Cultural Concert', detail: 'Songs, poems, and colorful celebration before April break.' }
			],
			testimonials: [
				{
					initials: 'FA',
					name: 'Faith Achieng',
					role: `Parent · PP1 · ${area}`,
					text: `My daughter used to cry at drop-off, and within a week at ${schoolName} she was running straight to her teacher. The care and cleanliness are unmatched.`
				},
				{
					initials: 'DK',
					name: 'Daniel Kamau',
					role: `Parent · Playgroup · ${area}`,
					text: 'Knowing the matron calls when the van arrives and seeing how confidently our son now sings and speaks makes every shilling worth it.'
				},
				{
					initials: 'MN',
					name: 'Mary Njeri',
					role: `Parent · PP2 · ${area}`,
					text: 'He started reading simple sentences before turning five, yet still comes home talking about how much fun he had playing outside.'
				}
			],
			gallery: [
				SHARED_GALLERY[6],
				SHARED_GALLERY[1],
				SHARED_GALLERY[5],
				SHARED_GALLERY[3],
				SHARED_GALLERY[4],
				SHARED_GALLERY[0]
			],
			faqs: [
				{
					q: 'What are your drop-off and pick-up hours?',
					a: 'Gates open at 7:00 AM for early drop-off with supervised play. Regular half-day ends at 12:30 PM and full-day care continues until 5:00 PM.'
				},
				{
					q: 'Do you provide meals and snacks?',
					a: 'Yes — fresh morning porridge/tea, mid-morning fruit snack, and a balanced hot lunch prepared on site. We accommodate allergies shared during admission.'
				},
				{
					q: 'How do you handle pickup security?',
					a: 'Children are only released to parents or pre-authorized guardians verified on file with the school office.'
				}
			]
		};
	}

	if (tier === 'junior_secondary') {
		return {
			tier,
			badgeLabel: 'Junior Secondary (JSS)',
			curriculumLabel: 'CBC Junior School — Grades 7 to 9',
			heroImage: '/images/academics-classroom.webp',
			heroImageAlt: `Junior Secondary learners collaborating at ${schoolName}`,
			defaultTagline: 'Curious Minds. Practical Mastery.',
			defaultDescription: `${schoolName} in ${area} delivers focused CBC Junior School education for Grades 7–9 — combining specialist teaching, science & ICT labs, pre-technical skills, and mentorship.`,
			defaultHeroHeading: 'Built for Junior\nSecondary Excellence',
			defaultHeroSubtext: `Dedicated specialist teachers, hands-on science & ICT labs, career pathway exploration, and KJSEA readiness in ${area}.`,
			defaultHours: 'Mon–Fri 7:30 AM–4:30 PM',
			stats: [
				{ icon: 'graduation-cap', value: 'Grades 7–9', label: 'CBC Junior School' },
				{ icon: 'flask', value: 'Labs', label: 'Science & ICT' },
				{ icon: 'users', value: '1:18', label: 'Teacher Ratio' },
				{ icon: 'compass', value: 'KJSEA', label: 'Pathway Prep' }
			],
			principal: {
				name: 'Mr. Brian Ochieng',
				role: 'Deputy Head — Junior School',
				quote: 'Junior School is where learners discover their strengths and choose their Senior School path with confidence.',
				message: `At ${schoolName}, our Grades 7–9 learners in ${area} transition smoothly from upper primary into specialist-taught subjects, practical integrated science, pre-technical studies, and guided career discovery — preparing every student to thrive in Senior School.`
			},
			programsHeading: 'Junior School Pathways',
			programsSubheading: 'Hands-on Grades 7–9 learning areas tailored to build STEM confidence, creativity, and KJSEA readiness.',
			programs: [
				{
					code: 'STEM Core',
					title: 'Integrated Science & Maths',
					subtitle: 'Lab practicals, digital literacy & reasoning',
					description: 'Dedicated specialist coaching across Mathematics, Integrated Science, Agriculture, and Computer Science.',
					highlights: ['Weekly lab practicals', 'KJSEA mock tracking', 'Guided math clinics'],
					icon: 'flask'
				},
				{
					code: 'Languages',
					title: 'Languages & Social Studies',
					subtitle: 'English, Kiswahili, Business & Leadership',
					description: 'Strong writing, debate, civic understanding, and bilingual fluency for confident communication.',
					highlights: ['Debate & journalism club', 'Structured reading circles', 'Public speaking skills'],
					icon: 'book-open'
				},
				{
					code: 'Pre-Technical',
					title: 'Pre-Technical & Creative Arts',
					subtitle: 'Practical skills, sports & enterprise',
					description: 'Bridging classroom theory with design, robotics, music, drama, and competitive athletics.',
					highlights: ['ICT & robotics projects', 'Kenya Music & Drama Festivals', 'Senior School pathway guidance'],
					icon: 'compass'
				}
			],
			clubs: [
				{ icon: 'flask', label: 'Science & Innovation' },
				{ icon: 'laptop', label: 'Coding & Robotics' },
				{ icon: 'trophy', label: 'Football & Athletics' },
				{ icon: 'music', label: 'Music & Drama' },
				{ icon: 'book-open', label: 'Debate & Journalism' },
				{ icon: 'users', label: 'Scouting & Leadership' }
			],
			whyChoose: [
				{
					icon: 'flask',
					title: 'Specialist JSS Labs',
					desc: 'Dedicated integrated science lab, modern computer room, and resource library for Grades 7–9.'
				},
				{
					icon: 'compass',
					title: 'Senior School Guidance',
					desc: 'Individualized competency tracking helping families choose STEM, Social Sciences, or Arts tracks.'
				},
				{
					icon: 'graduation-cap',
					title: 'TSC Specialist Faculty',
					desc: 'Subject-specialist educators focused exclusively on early adolescent learning and mentorship.'
				},
				{
					icon: 'bus',
					title: 'Safe Logistics & Meals',
					desc: 'Supervised school transport around ' + area + ' and freshly prepared balanced lunches daily.'
				}
			],
			admissionSteps: [
				{ step: '01', title: 'Book a JSS Tour', desc: 'Inspect our science & ICT labs and meet the Junior School faculty.' },
				{ step: '02', title: 'Submit KPSEA / Reports', desc: 'Share Grade 6 KPSEA results or latest school report for placement.' },
				{ step: '03', title: 'Confirm Enrollment', desc: 'Receive your admission letter, book list, and M-Pesa fee schedule.' }
			],
			gradeOptions: ['Grade 7 (New JSS Intake)', 'Grade 8 Transfer', 'Grade 9 (KJSEA Candidate)'],
			feeNote: 'Transparent termly fees payable via M-Pesa Paybill or bank transfer. Lab and co-curricular details shared during inquiry.',
			events: [
				{ day: '12', month: 'JAN', title: 'Grade 7 Orientation & Reporting', detail: 'Lab safety briefing, timetable walkthrough, and mentorship pairing.' },
				{ day: '19', month: 'FEB', title: 'JSS Parents Clinic', detail: 'One-on-one review of CBC portfolios and practical projects.' },
				{ day: '26', month: 'MAR', title: 'STEM & Career Exploration Day', detail: 'Student innovations, robotics demos, and Senior School talk.' }
			],
			testimonials: [
				{
					initials: 'JN',
					name: 'Joseph Njoroge',
					role: `Parent · Grade 8 · ${area}`,
					text: `We wanted a dedicated Junior School with real labs rather than overcrowded classrooms. ${schoolName} exceeded our expectations from week one.`
				},
				{
					initials: 'AM',
					name: 'Amina Mohammed',
					role: `Parent · Grade 7 · ${area}`,
					text: 'The transition after KPSEA felt calm and organized. Our daughter already knows she wants to pursue STEM in Senior School.'
				},
				{
					initials: 'SK',
					name: 'Stephen Korir',
					role: `Parent · Grade 9 · ${area}`,
					text: 'Regular progress updates, focused revision clinics, and teachers who genuinely mentor teenagers make a huge difference.'
				}
			],
			gallery: [
				SHARED_GALLERY[1],
				SHARED_GALLERY[2],
				SHARED_GALLERY[4],
				SHARED_GALLERY[3],
				SHARED_GALLERY[5],
				SHARED_GALLERY[0]
			],
			faqs: [
				{
					q: 'Do you accept Grade 7 placements after KPSEA?',
					a: 'Yes! Share your learner’s KPSEA results slip or Grade 6 school report using the inquiry form or WhatsApp button and we will confirm available slots.'
				},
				{
					q: 'Are science and ICT labs available at school?',
					a: 'Yes — Junior School learners attend weekly practical sessions in integrated science and digital literacy.'
				},
				{
					q: 'How do you prepare learners for KJSEA and Senior School?',
					a: 'We pair continuous CBC assessments with structured revision clinics and termly career pathway counseling for both learners and parents.'
				}
			]
		};
	}

	if (tier === 'secondary') {
		return {
			tier,
			badgeLabel: 'Secondary & Senior School',
			curriculumLabel: 'CBC Senior & KCSE Excellence',
			heroImage: '/images/hero-campus.webp',
			heroImageAlt: `Students walking across the sunlit compound at ${schoolName}`,
			defaultTagline: 'Discipline. Scholarship. Character.',
			defaultDescription: `${schoolName} in ${area} shapes principled, resilient young leaders through rigorous academics, modern laboratories, mentorship, and competitive sports.`,
			defaultHeroHeading: 'Shaping Leaders\nfor Kenya & Beyond',
			defaultHeroSubtext: `Strong academic discipline, well-equipped science & ICT labs, dedicated teachers, and holistic mentorship in ${area}.`,
			defaultHours: 'Mon–Fri 7:30 AM–4:30 PM • Sat 8:00 AM–1:00 PM',
			stats: [
				{ icon: 'award', value: '98%', label: 'Completion Rate' },
				{ icon: 'flask', value: '3+', label: 'Science & ICT Labs' },
				{ icon: 'users', value: '1:20', label: 'Teacher Ratio' },
				{ icon: 'trophy', value: '12+', label: 'Clubs & Sports' }
			],
			principal: {
				name: 'Mr. Peter Kipchoge',
				role: 'Principal',
				quote: 'True excellence pairs sharp academic results with integrity, service, and resilience.',
				message: `Welcome to ${schoolName}. Serving families across ${area} and beyond, our educators focus on disciplined study habits, practical lab mastery, career guidance, and character formation — preparing every student to thrive at university, TVET, and in life.`
			},
			programsHeading: 'Academic Pathways',
			programsSubheading: 'Structured tracks preparing learners for university, engineering, medicine, business, and creative careers.',
			programs: [
				{
					code: 'STEM Track',
					title: 'Sciences & Technology',
					subtitle: 'Physics, Chemistry, Biology, Maths & ICT',
					description: 'Practical lab sessions, math clinics, and coding projects for future doctors, engineers, and innovators.',
					highlights: ['Dedicated practical labs', 'Math & Science Olympiad prep', 'Weekly problem-solving clinics'],
					icon: 'flask'
				},
				{
					code: 'Humanities',
					title: 'Social Sciences & Languages',
					subtitle: 'English, Kiswahili, History, Business & CRE',
					description: 'Critical thinking, debate, essay mastery, and leadership foundations grounded in Kenyan and global context.',
					highlights: ['Debate & Journalism Club', 'Strong bilingual mastery', 'University career counseling'],
					icon: 'book-open'
				},
				{
					code: 'Applied & Arts',
					title: 'Arts, Sports & Enterprise',
					subtitle: 'Agriculture, Music, Homescience & Athletics',
					description: 'Hands-on talent development connecting classroom concepts to entrepreneurship and national competitions.',
					highlights: ['Kenya Music & Drama Festivals', 'Competitive athletics & football', 'Entrepreneurship projects'],
					icon: 'trophy'
				}
			],
			clubs: [
				{ icon: 'flask', label: 'Science & Innovation' },
				{ icon: 'trophy', label: 'Football & Athletics' },
				{ icon: 'music', label: 'Drama & Music Festival' },
				{ icon: 'book-open', label: 'Debate & Journalism' },
				{ icon: 'laptop', label: 'Coding & Robotics' },
				{ icon: 'users', label: 'Scouting & Leadership' }
			],
			whyChoose: [
				{
					icon: 'award',
					title: 'Consistent Results',
					desc: 'Structured continuous assessment, revision clinics, and individualized academic tracking every term.'
				},
				{
					icon: 'flask',
					title: 'Practical Learning Labs',
					desc: 'Well-stocked science laboratories, a quiet resource library, and modern computer workstations.'
				},
				{
					icon: 'shield-check',
					title: 'Strong Mentorship',
					desc: 'Guidance and counselling, chaplaincy/values sessions, and approachable house & class masters.'
				},
				{
					icon: 'bus',
					title: 'Day & Support Logistics',
					desc: 'Safe compound security, balanced dining program, and reliable transport routes across ' + area + '.'
				}
			],
			admissionSteps: [
				{ step: '01', title: 'Request Prospectus', desc: 'Inquire online or visit the admissions office for the current term guide.' },
				{ step: '02', title: 'Academic Assessment', desc: 'Submit previous report form / KPSEA results and attend a brief placement interview.' },
				{ step: '03', title: 'Confirm Enrollment', desc: 'Receive your admission letter, uniform list, and M-Pesa fee payment details.' }
			],
			gradeOptions: ['Grade 10 (Senior School)', 'Form 2 Transfer', 'Form 3 Transfer', 'Form 4 Candidate'],
			feeNote: 'Transparent termly fee structure payable via M-Pesa Paybill or bank deposit. Scholarships and flexible installment plans discussed at admission.',
			events: [
				{ day: '12', month: 'JAN', title: 'Term 1 Reporting & Orientation', detail: 'New student welcome, uniform check, and academic goal setting.' },
				{ day: '20', month: 'FEB', title: 'Academic Clinics & Parents Day', detail: 'One-on-one progress review with subject teachers.' },
				{ day: '27', month: 'MAR', title: 'Inter-House Sports & Music Day', detail: 'Track events, ball games, and choral performances.' }
			],
			testimonials: [
				{
					initials: 'BO',
					name: 'Brian Ochieng',
					role: `Parent · Senior School · ${area}`,
					text: `The teachers at ${schoolName} genuinely follow up on each student. My son’s confidence in Physics and Mathematics transformed within two terms.`
				},
				{
					initials: 'FH',
					name: 'Fatuma Hassan',
					role: `Parent · ${area}`,
					text: 'We chose this school for its discipline and warmth. Our daughter balances her studies with debate and athletics and stays deeply motivated.'
				},
				{
					initials: 'SM',
					name: 'Samuel Mwangi',
					role: `Parent · Alumni Family`,
					text: 'Both our children gained strong grades and real leadership skills here. Communication from the principal’s office is always prompt and honest.'
				}
			],
			gallery: [
				SHARED_GALLERY[2],
				SHARED_GALLERY[0],
				SHARED_GALLERY[3],
				SHARED_GALLERY[4],
				SHARED_GALLERY[5],
				SHARED_GALLERY[1]
			],
			faqs: [
				{
					q: 'Do you accept mid-year transfers?',
					a: 'Yes, transfers are reviewed at the start of each term subject to space availability and a review of the learner’s latest academic report.'
				},
				{
					q: 'How are parents kept updated on academic progress?',
					a: 'We share mid-term and end-of-term reports, host dedicated Parents Clinics every term, and communicate urgent notices via SMS and WhatsApp.'
				},
				{
					q: 'What co-curricular activities are available?',
					a: 'Students take part in football, volleyball, athletics, drama & music festivals, debate, science congress, scouting, and ICT club.'
				}
			]
		};
	}

	if (tier === 'international') {
		return {
			tier,
			badgeLabel: 'International Academy',
			curriculumLabel: 'Global & British/IGCSE Pathway',
			heroImage: '/images/hero-campus.webp',
			heroImageAlt: `Modern international campus at ${schoolName}`,
			defaultTagline: 'Global Standards. Kenyan Heart.',
			defaultDescription: `${schoolName} in ${area} delivers internationally benchmarked education combining academic rigor, creativity, digital fluency, and strong global citizenship.`,
			defaultHeroHeading: 'Inspired Learning\nfor a Connected World',
			defaultHeroSubtext: `An inclusive international school community in ${area} nurturing critical thinkers, confident communicators, and compassionate global citizens.`,
			defaultHours: 'Mon–Fri 7:45 AM–3:45 PM',
			stats: [
				{ icon: 'globe', value: 'IGCSE', label: 'Global Curriculum' },
				{ icon: 'users', value: '1:14', label: 'Class Ratio' },
				{ icon: 'laptop', value: '1:1', label: 'Digital Readiness' },
				{ icon: 'award', value: '15+', label: 'Enrichment Clubs' }
			],
			principal: {
				name: 'Dr. Grace Wanjiku',
				role: 'Head of School',
				quote: 'We prepare students not just for exams, but to lead thoughtfully in an interconnected world.',
				message: `At ${schoolName}, every student is known by name, challenged academically, and supported pastorally. Set on a calm green campus in ${area}, our international faculty blends inquiry-based learning with modern STEM, arts, languages, and community service.`
			},
			programsHeading: 'Learning Stages',
			programsSubheading: 'A seamless educational journey from Early Years through secondary certification.',
			programs: [
				{
					code: 'Ages 3–5',
					title: 'Early Years Foundation',
					subtitle: 'Inquiry, phonics & outdoor discovery',
					description: 'Purposeful play, literacy foundations, creative arts, and social-emotional growth in sunlit spaces.',
					highlights: ['Child-led exploration', 'Small educator ratios', 'Music, French & swimming'],
					icon: 'sparkles'
				},
				{
					code: 'Ages 6–11',
					title: 'Primary School',
					subtitle: 'Core literacy, numeracy & global projects',
					description: 'Engaging cross-curricular learning strengthening research skills, collaboration, coding, and confidence.',
					highlights: ['Inquiry-driven units', 'Specialist ICT & Art labs', 'Structured reading culture'],
					icon: 'book-open'
				},
				{
					code: 'Ages 12–18',
					title: 'Lower & Upper Secondary',
					subtitle: 'IGCSE & university pathway prep',
					description: 'Rigorous subject depth across sciences, humanities, languages, business, and creative portfolios.',
					highlights: ['Modern science laboratories', 'University & career advising', 'Model UN & leadership'],
					icon: 'globe'
				}
			],
			clubs: [
				{ icon: 'globe', label: 'Model UN & Debate' },
				{ icon: 'laptop', label: 'Robotics & Coding' },
				{ icon: 'music', label: 'Orchestra & Choir' },
				{ icon: 'trophy', label: 'Football & Athletics' },
				{ icon: 'flask', label: 'STEM Research Club' },
				{ icon: 'heart', label: 'Community Service' }
			],
			whyChoose: [
				{
					icon: 'globe',
					title: 'Internationally Recognized',
					desc: 'Globally portable curriculum standards supporting smooth transitions to top universities worldwide.'
				},
				{
					icon: 'users',
					title: 'Personalized Attention',
					desc: 'Small class sizes ensure tailored learning support, extension challenges, and strong pastoral care.'
				},
				{
					icon: 'laptop',
					title: 'Future-Ready Facilities',
					desc: 'Bright collaborative classrooms, dedicated science labs, digital studios, and curated library spaces.'
				},
				{
					icon: 'shield-check',
					title: 'Safe Green Campus',
					desc: 'Secure gated grounds in ' + area + ' with supervised bus transport and freshly prepared meals.'
				}
			],
			admissionSteps: [
				{ step: '01', title: 'Private Campus Tour', desc: 'Experience classes in session and meet our Heads of Section.' },
				{ step: '02', title: 'Student Placement', desc: 'Share prior school transcripts and complete a friendly readiness check.' },
				{ step: '03', title: 'Offer & Onboarding', desc: 'Receive your placement offer, calendar, and transport/uniform guide.' }
			],
			gradeOptions: ['Early Years (3–5)', 'Primary (Years 1–6)', 'Lower Secondary (Years 7–9)', 'IGCSE / Senior (Years 10–13)'],
			feeNote: 'Termly tuition schedules and transport band rates are shared during your personalized admissions consultation. Bank transfer & M-Pesa accepted.',
			events: [
				{ day: '18', month: 'JAN', title: 'Admissions Open Morning', detail: 'Guided campus tour, Q&A with faculty, and refreshments.' },
				{ day: '14', month: 'FEB', title: 'International Languages & Culture Day', detail: 'Celebrating music, cuisine, and heritage across our community.' },
				{ day: '29', month: 'MAR', title: 'STEM & Innovation Showcase', detail: 'Student robotics, coding, and science exhibits for parents.' }
			],
			testimonials: [
				{
					initials: 'NK',
					name: 'Nadia Kariuki',
					role: `Parent · Primary · ${area}`,
					text: `${schoolName} strikes a rare balance between academic rigor and warmth. Our children are challenged every day and genuinely love coming to school.`
				},
				{
					initials: 'EO',
					name: 'Edward Otieno',
					role: `Parent · Secondary · ${area}`,
					text: 'Moving back to Kenya, we wanted global standards without losing our cultural grounding. The faculty and pastoral support exceeded expectations.'
				},
				{
					initials: 'CW',
					name: 'Claire Wambui',
					role: `Parent · Early Years`,
					text: 'Communication is effortless, class sizes are genuinely small, and the growth in our daughter’s curiosity has been remarkable.'
				}
			],
			gallery: [
				SHARED_GALLERY[0],
				SHARED_GALLERY[4],
				SHARED_GALLERY[2],
				SHARED_GALLERY[3],
				SHARED_GALLERY[1],
				SHARED_GALLERY[5]
			],
			faqs: [
				{
					q: 'When are your main intakes?',
					a: 'Our primary intake is in September with rolling admissions available in January and April depending on seat availability.'
				},
				{
					q: 'Do you offer school bus transport?',
					a: 'Yes — vetted, GPS-monitored bus routes connect major residential neighborhoods around ' + area + '.'
				},
				{
					q: 'Can we book a private tour before applying?',
					a: 'Absolutely. Use the inquiry form or WhatsApp button below and our admissions team will confirm a convenient weekday slot.'
				}
			]
		};
	}

	if (tier === 'training') {
		return {
			tier,
			badgeLabel: 'Skills & Career Training',
			curriculumLabel: 'Practical Certified Programs',
			heroImage: '/images/campus-ict.webp',
			heroImageAlt: `Learners in a hands-on training session at ${schoolName}`,
			defaultTagline: 'Practical Skills. Real Careers.',
			defaultDescription: `${schoolName} in ${area} delivers hands-on, industry-aligned training led by experienced instructors with flexible schedules and recognized certification.`,
			defaultHeroHeading: 'Build Skills That\nMove You Forward',
			defaultHeroSubtext: `Practical, mentor-led courses and flexible intakes in ${area} designed for career growth, employability, and confidence.`,
			defaultHours: 'Mon–Sat 8:00 AM–5:30 PM',
			stats: [
				{ icon: 'award', value: 'Certified', label: 'Recognized Courses' },
				{ icon: 'users', value: 'Small', label: 'Practical Cohorts' },
				{ icon: 'clock', value: 'Flexible', label: 'Day & Evening' },
				{ icon: 'wallet', value: 'M-Pesa', label: 'Easy Installments' }
			],
			principal: {
				name: 'Mr. David Mutua',
				role: 'Center Director',
				quote: 'Theory opens the door — hands-on practice gives you the confidence to walk through it.',
				message: `Welcome to ${schoolName}. Every program at our ${area} campus is built around real-world practice, patient instructors, and clear assessment milestones so graduates leave ready to work, drive, or launch with confidence.`
			},
			programsHeading: 'Training Programs',
			programsSubheading: 'Structured, beginner-friendly tracks with flexible schedules to fit work or school.',
			programs: [
				{
					code: 'Foundation',
					title: 'Core Certificate Track',
					subtitle: 'Step-by-step beginner training',
					description: 'Build rock-solid fundamentals through guided demos, supervised practice, and supportive feedback.',
					highlights: ['No prior experience required', 'Printed & digital study guides', 'Friendly small groups'],
					icon: 'book-open'
				},
				{
					code: 'Practical',
					title: 'Hands-On Intensive',
					subtitle: 'Real-world tools & assessments',
					description: 'Focused practical labs and mock tests designed to sharpen speed, safety, and professional readiness.',
					highlights: ['Supervised practice hours', 'Mock exam preparation', 'Industry-experienced trainers'],
					icon: 'laptop'
				},
				{
					code: 'Weekend',
					title: 'Executive & Weekend Class',
					subtitle: 'Designed for working learners',
					description: 'Compact evening and Saturday sessions letting you upskill without pausing your daily schedule.',
					highlights: ['Flexible attendance options', 'Installment fee plans', 'Direct instructor support'],
					icon: 'clock'
				}
			],
			clubs: [
				{ icon: 'laptop', label: 'Digital Skills Lab' },
				{ icon: 'award', label: 'Exam Prep Clinics' },
				{ icon: 'users', label: 'Peer Study Groups' },
				{ icon: 'compass', label: 'Career Guidance' },
				{ icon: 'shield-check', label: 'Safety & Compliance' },
				{ icon: 'wallet', label: 'Enterprise Basics' }
			],
			whyChoose: [
				{
					icon: 'award',
					title: 'Recognized Certification',
					desc: 'Clear assessment pathways aligned with Kenyan training and regulatory standards.'
				},
				{
					icon: 'clock',
					title: 'Flexible Intakes',
					desc: 'Morning, afternoon, evening, and Saturday cohorts starting every month.'
				},
				{
					icon: 'users',
					title: 'Patient Instructors',
					desc: 'Experienced trainers committed to hands-on coaching until every learner masters the skill.'
				},
				{
					icon: 'wallet',
					title: 'Accessible Fee Plans',
					desc: 'Pay comfortably in M-Pesa installments while you complete your training.'
				}
			],
			admissionSteps: [
				{ step: '01', title: 'Choose Your Track', desc: 'Message us on WhatsApp or visit the desk to pick your ideal schedule.' },
				{ step: '02', title: 'Register & Set Up', desc: 'Bring your ID/Passport copy and select your preferred intake date.' },
				{ step: '03', title: 'Start Practical Sessions', desc: 'Begin hands-on classes with your trainer and clear exam milestones.' }
			],
			gradeOptions: ['Morning Intake', 'Afternoon Intake', 'Evening Class', 'Weekend / Saturday Cohort'],
			feeNote: 'Affordable course fees with flexible M-Pesa Paybill installment plans. Contact the desk for the current intake schedule.',
			events: [
				{ day: '06', month: 'JAN', title: 'January Intake Open', detail: 'Registration open for morning, evening, and weekend cohorts.' },
				{ day: '03', month: 'FEB', title: 'February Cohort Orientation', detail: 'Meet your instructors and receive your practical timetable.' },
				{ day: '28', month: 'FEB', title: 'Mock Assessment & Skills Day', detail: 'Timed practice and personalized feedback before final exams.' }
			],
			testimonials: [
				{
					initials: 'JO',
					name: 'Joseph Otieno',
					role: `Graduate · ${area}`,
					text: `The instructors at ${schoolName} are remarkably patient. I joined as a complete beginner and passed comfortably on my first attempt.`
				},
				{
					initials: 'MW',
					name: 'Mercy Wanjiku',
					role: `Evening Student · ${area}`,
					text: 'Being able to attend after work and pay in flexible M-Pesa installments made all the difference for me.'
				},
				{
					initials: 'AK',
					name: 'Abdi Karim',
					role: `Graduate · ${area}`,
					text: 'Practical sessions start right away instead of endless notes. I strongly recommend them to anyone serious about learning.'
				}
			],
			gallery: [
				SHARED_GALLERY[4],
				SHARED_GALLERY[3],
				SHARED_GALLERY[1],
				SHARED_GALLERY[2],
				SHARED_GALLERY[0],
				SHARED_GALLERY[5]
			],
			faqs: [
				{
					q: 'When do new intakes start?',
					a: 'New cohorts open at the start of every month across weekday and Saturday schedules.'
				},
				{
					q: 'Can I pay fees in installments?',
					a: 'Yes — most programs allow a deposit to begin classes followed by convenient M-Pesa installments.'
				},
				{
					q: 'What documents do I need to register?',
					a: 'Bring a copy of your National ID or Passport and two passport-size photos (we’ll confirm any program-specific items on WhatsApp).'
				}
			]
		};
	}

	// Default: 'primary' — Kenyan CBC Pre-Primary, Primary & Junior School Academy
	return {
		tier: 'primary',
		badgeLabel: 'CBC Primary & Junior School',
		curriculumLabel: 'Competency-Based Curriculum (CBC)',
		heroImage: '/images/hero-campus.webp',
		heroImageAlt: `Students walking across the green sunlit campus of ${schoolName}`,
		defaultTagline: 'Nurturing Excellence. Rooted in Values.',
		defaultDescription: `${schoolName} in ${area} delivers holistic CBC education from Early Years through Junior School — combining academic strength, digital literacy, sports, and caring mentorship.`,
		defaultHeroHeading: 'Quality Education\nBuilt for Tomorrow',
		defaultHeroSubtext: `A welcoming Kenyan CBC school in ${area} offering small classes, dedicated teachers, modern labs, safe transport, and strong moral values.`,
		defaultHours: 'Mon–Fri 7:30 AM–4:30 PM',
		stats: [
			{ icon: 'graduation-cap', value: 'CBC', label: 'PP1 to Grade 9' },
			{ icon: 'users', value: '1:18', label: 'Teacher Ratio' },
			{ icon: 'bus', value: 'Safe', label: 'Transport Routes' },
			{ icon: 'trophy', value: '10+', label: 'Clubs & Sports' }
		],
		principal: {
			name: 'Dr. Grace Wanjiku',
			role: 'Head of School',
			quote: 'Every child has a unique gift — our job is to nurture it with patience, discipline, and joyful curiosity.',
			message: `Welcome to ${schoolName}. Serving families in ${area}, we blend strong literacy and numeracy with hands-on CBC projects, ICT skills, sports, and timeless Kenyan values of respect and hard work. We invite you to visit our compound and experience the warmth of our community firsthand.`
		},
		programsHeading: 'Our Learning Pathways',
		programsSubheading: 'Complete CBC progression designed to build confident readers, problem-solvers, and responsible young citizens.',
		programs: [
			{
				code: 'PP1 – PP2',
				title: 'Pre-Primary (Early Years)',
				subtitle: 'Play-based literacy & social confidence',
				description: 'Warm, structured early years classrooms building phonics, early numbers, creativity, and joyful school habits.',
				highlights: ['Caring ECDE specialists', 'Sensory & outdoor play', 'Smooth Grade 1 readiness'],
				icon: 'sparkles'
			},
			{
				code: 'Grades 1 – 6',
				title: 'Lower & Upper Primary',
				subtitle: 'Strong core academics & discovery',
				description: 'Engaging CBC lessons in English, Kiswahili, Maths, Science & Technology, Creative Arts, and Agriculture.',
				highlights: ['Small interactive classes', 'Guided ICT & library hours', 'Reading & spelling clinics'],
				icon: 'book-open'
			},
			{
				code: 'Grades 7 – 9',
				title: 'Junior School (JSS)',
				subtitle: 'Labs, pre-technical skills & KPSEA prep',
				description: 'Dedicated specialist teachers, science practicals, coding, leadership mentorship, and focused career exploration.',
				highlights: ['Modern science & ICT labs', 'KJSEA readiness tracking', 'Structured mentorship'],
				icon: 'flask'
			}
		],
		clubs: [
			{ icon: 'trophy', label: 'Football & Athletics' },
			{ icon: 'music', label: 'Music & Drama Festivals' },
			{ icon: 'laptop', label: 'Coding & Robotics' },
			{ icon: 'book-open', label: 'Debate & Reading' },
			{ icon: 'users', label: 'Scouting & Leadership' },
			{ icon: 'globe', label: 'French & Kiswahili' }
		],
		whyChoose: [
			{
				icon: 'graduation-cap',
				title: 'Dedicated CBC Teachers',
				desc: 'TSC-registered educators trained in competency-based assessment and warm, individualized student support.'
			},
			{
				icon: 'laptop',
				title: 'Science & Digital Labs',
				desc: 'Hands-on computer literacy, robotics basics, and science experiments preparing learners for the future.'
			},
			{
				icon: 'utensils',
				title: 'Hot Meals & Nutrition',
				desc: 'Freshly cooked morning porridge, balanced lunches, and clean drinking water across the compound.'
			},
			{
				icon: 'bus',
				title: 'Reliable Transport',
				desc: 'Safe morning and evening school buses serving major estates around ' + area + ' with attentive staff.'
			}
		],
		admissionSteps: [
			{ step: '01', title: 'Book a School Tour', desc: 'Visit our classrooms, meet the teachers, and ask anything about daily life.' },
			{ step: '02', title: 'Placement Assessment', desc: 'Submit birth certificate & recent report form for a friendly grade-level check.' },
			{ step: '03', title: 'Welcome Aboard', desc: 'Receive your admission pack, uniform guide, transport route, and M-Pesa fee details.' }
		],
		gradeOptions: ['PP1 / PP2 (Early Years)', 'Grades 1 – 3 (Lower Primary)', 'Grades 4 – 6 (Upper Primary)', 'Grades 7 – 9 (Junior School)'],
		feeNote: 'Fair, transparent termly fee structure payable via M-Pesa Paybill or bank transfer. Sibling discounts available.',
		events: [
			{ day: '12', month: 'JAN', title: 'Term 1 Opening & New Family Welcome', detail: 'Gates open at 7:15 AM — orientation for joining learners.' },
			{ day: '21', month: 'FEB', title: 'Parents Open Day & Academic Clinic', detail: 'Walk through CBC portfolios with your child’s class teacher.' },
			{ day: '28', month: 'MAR', title: 'Sports, Music & Cultural Day', detail: 'Family celebration showcasing athletics, choirs, and art.' }
		],
		testimonials: [
			{
				initials: 'GW',
				name: 'Grace Wambui',
				role: `Parent · Grade 5 · ${area}`,
				text: `Moving our children to ${schoolName} was the best decision we made. Their reading confidence, neatness, and enthusiasm for school grew immediately.`
			},
			{
				initials: 'PK',
				name: 'Peter Kamau',
				role: `Parent · Junior School · ${area}`,
				text: 'The teachers know every child personally and give honest updates each term. Our son loves the science lab and football sessions.'
			},
			{
				initials: 'FC',
				name: 'Faith Chebet',
				role: `Parent · PP2 · ${area}`,
				text: 'Safe compound, dependable school bus, warm hot lunches, and teachers who genuinely care. It feels like an extended family.'
			}
		],
		gallery: [
			SHARED_GALLERY[0],
			SHARED_GALLERY[1],
			SHARED_GALLERY[2],
			SHARED_GALLERY[3],
			SHARED_GALLERY[4],
			SHARED_GALLERY[5]
		],
		faqs: [
			{
				q: 'Which curriculum do you follow?',
				a: 'We deliver the Kenyan Competency-Based Curriculum (CBC) from Pre-Primary (PP1–PP2) through Upper Primary and Junior School (Grades 7–9), enriched with ICT and co-curricular clubs.'
			},
			{
				q: 'Do you provide school transport and hot lunch?',
				a: 'Yes. We run safe morning and afternoon bus routes serving neighborhoods around ' + area + ', and serve freshly prepared hot meals at school daily.'
			},
			{
				q: 'How can I pay school fees?',
				a: 'Fees are payable termly via M-Pesa Paybill or bank deposit. Exact Paybill details and flexible installment options are shared upon admission.'
			}
		]
	};
}
