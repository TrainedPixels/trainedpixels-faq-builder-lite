/**
 * API Utility Functions for FAQ Manager
 */

const { apiUrl, nonce } = window.trained_faq_manager || {};

/**
 * Fetch all FAQs (filtered to general context only)
 */
export const getFaqs = async () => {
	const response = await fetch(`${apiUrl}/faqs?context=general`, {
		headers: {
			'X-WP-Nonce': nonce,
		},
	});

	if (!response.ok) {
		throw new Error('Failed to fetch FAQs');
	}

	return response.json();
};

/**
 * Fetch all categories
 */
export const getCategories = async () => {
	const response = await fetch(`${apiUrl}/categories`, {
		headers: {
			'X-WP-Nonce': nonce,
		},
	});

	if (!response.ok) {
		throw new Error('Failed to fetch categories');
	}

	return response.json();
};

/**
 * Create a new FAQ
 */
export const createFaq = async (data) => {
	const response = await fetch(`${apiUrl}/faqs`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			'X-WP-Nonce': nonce,
		},
		body: JSON.stringify({ ...data, context: 'general' }),
	});

	if (!response.ok) {
		throw new Error('Failed to create FAQ');
	}

	return response.json();
};

/**
 * Update an existing FAQ
 */
export const updateFaq = async (id, data) => {
	const response = await fetch(`${apiUrl}/faqs/${id}`, {
		method: 'PUT',
		headers: {
			'Content-Type': 'application/json',
			'X-WP-Nonce': nonce,
		},
		body: JSON.stringify(data),
	});

	if (!response.ok) {
		throw new Error('Failed to update FAQ');
	}

	return response.json();
};

/**
 * Delete a FAQ
 */
export const deleteFaq = async (id) => {
	const response = await fetch(`${apiUrl}/faqs/${id}`, {
		method: 'DELETE',
		headers: {
			'X-WP-Nonce': nonce,
		},
	});

	if (!response.ok) {
		throw new Error('Failed to delete FAQ');
	}

	return response.json();
};

/**
 * Create a category
 */
export const createCategory = async (data) => {
	const response = await fetch(`${apiUrl}/categories`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			'X-WP-Nonce': nonce,
		},
		body: JSON.stringify(data),
	});

	if (!response.ok) {
		const error = await response.json();
		throw new Error(error.message || 'Failed to create category');
	}

	return response.json();
};

/**
 * Update a category
 */
export const updateCategory = async (id, data) => {
	const response = await fetch(`${apiUrl}/categories/${id}`, {
		method: 'PUT',
		headers: {
			'Content-Type': 'application/json',
			'X-WP-Nonce': nonce,
		},
		body: JSON.stringify(data),
	});

	if (!response.ok) {
		const error = await response.json();
		throw new Error(error.message || 'Failed to update category');
	}

	return response.json();
};

/**
 * Delete a category
 */
export const deleteCategory = async (id) => {
	const response = await fetch(`${apiUrl}/categories/${id}`, {
		method: 'DELETE',
		headers: {
			'X-WP-Nonce': nonce,
		},
	});

	if (!response.ok) {
		const error = await response.json();
		throw new Error(error.message || 'Failed to delete category');
	}

	return response.json();
};
