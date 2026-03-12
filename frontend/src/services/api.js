const API_BASE_URL = '/api';

/**
 * Send business details to backend and receive an AI-generated marketing strategy.
 * @param {Object} formData - Business details from the wizard form
 * @returns {Promise<Object>} - The generated strategy
 */
export async function generateStrategy(formData) {
    const response = await fetch(`${API_BASE_URL}/generate-strategy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.detail || `Server error: ${response.status}`);
    }

    return response.json();
}
