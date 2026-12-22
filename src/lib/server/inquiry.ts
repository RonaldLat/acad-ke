import { fail } from '@sveltejs/kit';
import { buildWhatsappHref } from '#lib/utils/school.ts';
import type { ActiveSchool } from '#lib/server/schoolProfile.ts';

export interface InquiryFormValues {
	parentName: string;
	phone: string;
	email: string;
	learnerName: string;
	gradeLevel: string;
	preferredTerm: string;
	visitRequested: boolean;
	notes: string;
}

export async function handleAdmissionInquiry(request: Request, school: ActiveSchool) {
	const formData = await request.formData();
	const parentName = String(formData.get('parentName') ?? '').trim();
	const phone = String(formData.get('phone') ?? '').trim();
	const email = String(formData.get('email') ?? '').trim();
	const learnerName = String(formData.get('learnerName') ?? '').trim();
	const gradeLevel = String(formData.get('gradeLevel') ?? '').trim();
	const preferredTerm = String(formData.get('preferredTerm') ?? 'Term 1').trim();
	const visitRequested = formData.get('visitRequested') === 'on';
	const notes = String(formData.get('notes') ?? '').trim();

	const values: InquiryFormValues = {
		parentName,
		phone,
		email,
		learnerName,
		gradeLevel,
		preferredTerm,
		visitRequested,
		notes
	};

	if (!parentName || !phone || !gradeLevel) {
		return fail(400, {
			error: 'Please enter your name, phone/WhatsApp number, and the level or grade of interest.',
			values
		});
	}

	const phoneDigits = phone.replace(/\D/g, '');
	if (phoneDigits.length < 9) {
		return fail(400, {
			error: 'Please enter a valid Kenyan phone number (e.g. 0712 345 678).',
			values
		});
	}

	// Replicates auto-spares request-quote pattern: validate -> reference code -> pre-filled WhatsApp summary
	const reference = `ADM-${Date.now().toString(36).toUpperCase().slice(-6)}`;
	const whatsappSummary = [
		`Hello ${school.name}! Admission Inquiry (${reference})`,
		`Parent/Applicant: ${parentName}`,
		`Phone: ${phone}`,
		email ? `Email: ${email}` : null,
		learnerName ? `Learner: ${learnerName}` : null,
		`Level/Track: ${gradeLevel}`,
		`Preferred Intake: ${preferredTerm}`,
		visitRequested ? 'Request: Campus tour / visit requested' : null,
		notes ? `Notes: ${notes}` : null
	]
		.filter(Boolean)
		.join('\n');

	const whatsappHref = buildWhatsappHref(school.whatsapp, whatsappSummary);

	console.info('[Admission Inquiry]', {
		reference,
		schoolSlug: school.slug,
		schoolName: school.name,
		...values
	});

	return {
		success: true,
		reference,
		whatsappSummary,
		whatsappHref,
		values
	};
}
