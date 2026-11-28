export const validateProducts = (products) => {
  const errors = [];
  const ids = new Set();
  const categoryCounts = {};
  const requiredCategories = ['Vegetables', 'Fruits', 'Grains', 'Pulses', 'Spices', 'Dairy'];
  const minPerCategory = 50;

  products.forEach((product, index) => {
    // Check ID
    if (!product.id) {
      errors.push(`Product at index ${index} missing ID`);
    } else if (ids.has(product.id)) {
      errors.push(`Duplicate ID found: ${product.id}`);
    }
    ids.add(product.id);

    // Check required fields
    ['name', 'category', 'farmerName', 'location', 'image'].forEach(field => {
      if (!product[field]) {
        errors.push(`Product ${product.id || index} missing field: ${field}`);
      }
    });

    // Count categories
    if (product.category) {
      categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1;
    }
  });

  // Check category counts
  requiredCategories.forEach(cat => {
    const count = categoryCounts[cat] || 0;
    if (count < minPerCategory) {
      errors.push(`Category ${cat} has only ${count} products (minimum ${minPerCategory} required)`);
    }
  });

  // Check total products
  if (products.length < 300) {
    errors.push(`Total products: ${products.length} (minimum 300 required)`);
  }

  return {
    isValid: errors.length === 0,
    errors,
    categoryCounts
  };
};
