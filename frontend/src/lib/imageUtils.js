/**
 * Helper function to get product images (handles both array and JSON string)
 * @param {Object} product - Product object
 * @returns {Array} Array of image URLs
 */
export const getProductImages = (product) => {
  if (!product || !product.images) return [];
  
  // If already an array, return it
  if (Array.isArray(product.images)) {
    return product.images;
  }
  
  // If it's a string, try to parse it as JSON
  if (typeof product.images === 'string') {
    try {
      const parsed = JSON.parse(product.images);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      // If parsing fails, return empty array
      console.warn('Failed to parse product images:', e);
      return [];
    }
  }
  
  return [];
};

/**
 * Get the first image URL from a product
 * @param {Object} product - Product object
 * @param {string} fallback - Fallback image URL
 * @returns {string} Image URL
 */
export const getFirstImage = (product, fallback = 'https://via.placeholder.com/400x600?text=No+Image') => {
  const images = getProductImages(product);
  return images[0] || fallback;
};

