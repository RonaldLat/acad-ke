import { error } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { getSchoolBySlug } from '#lib/server/schoolProfile.ts';
import { handleAdmissionInquiry } from '#lib/server/inquiry.ts';

export const load: PageServerLoad = async ({ params }) => {
	const school = await getSchoolBySlug(params.slug);
	if (!school) {
		throw error(404, 'School demo page not found');
	}
	return { school };
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const school = await getSchoolBySlug(params.slug);
		if (!school) {
			throw error(404, 'School demo page not found');
		}
		return handleAdmissionInquiry(request, school);
	}
};
