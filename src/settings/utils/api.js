import apiFetch from '@wordpress/api-fetch';

/**
 * Get settings from API
 */
export const getSettings = async () => {
	try {
		const response = await apiFetch({
			path: '/trained-faq-builder-pro/v1/settings',
			method: 'GET',
		});
		return response.data;
	} catch (error) {
		throw error;
	}
};

/**
 * Update settings via API
 */
export const updateSettings = async (settings) => {
	try {
		const response = await apiFetch({
			path: '/trained-faq-builder-pro/v1/settings',
			method: 'POST',
			data: settings,
		});
		return response.data;
	} catch (error) {
		throw error;
	}
};
