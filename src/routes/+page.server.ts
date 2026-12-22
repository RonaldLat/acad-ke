import type { Actions, PageServerLoad } from './$types';
import { getActiveSchoolProfile } from '#lib/server/schoolProfile.ts';
import { handleAdmissionInquiry } from '#lib/server/inquiry.ts';

export const load: PageServerLoad = async () => {
	const school = await getActiveSchoolProfile();
	return { school };
};

export const actions: Actions = {
	default: async ({ request }) => {
		const school = await getActiveSchoolProfile();
		return handleAdmissionInquiry(request, school);
	}
};
