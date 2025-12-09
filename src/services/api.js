const API_BASE_URL = 'http://localhost:3001';

// Fetch all schemes
export const getAllSchemes = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/schemes`);
    if (!response.ok) {
      throw new Error('Failed to fetch schemes');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching schemes:', error);
    // Fallback to empty array if API fails
    return [];
  }
};

// Fetch a single scheme by ID
export const getSchemeById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/schemes/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch scheme');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching scheme:', error);
    return null;
  }
};

// Fetch schemes by category
export const getSchemesByCategory = async (category) => {
  try {
    const response = await fetch(`${API_BASE_URL}/schemes?category=${category}`);
    if (!response.ok) {
      throw new Error('Failed to fetch schemes by category');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching schemes by category:', error);
    return [];
  }
};

// Search schemes
export const searchSchemes = async (searchTerm) => {
  try {
    // JSON Server doesn't support full-text search by default, so we fetch all and filter
    const allSchemes = await getAllSchemes();
    const filtered = allSchemes.filter(scheme =>
      scheme.scheme_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scheme.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return filtered;
  } catch (error) {
    console.error('Error searching schemes:', error);
    return [];
  }
};

