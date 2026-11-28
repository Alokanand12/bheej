import products from '../src/data/products.js';
import { validateProducts } from '../src/utils/productValidator.js';

const result = validateProducts(products);

if (result.isValid) {
  console.log('Validation successful!');
  console.log('Category counts:', result.categoryCounts);
} else {
  console.error('Validation failed:', result.errors);
}
