import { motion } from 'framer-motion';
import { Search, Sun, Leaf } from 'lucide-react';
import './ProductFilters.css';

const ProductFilters = ({
  products,
  onFilterChange,
  selectedCategory,
  selectedFarmer,
  onCategoryChange,
  onFarmerChange
}) => {
  const categories = [...new Set(products.map(p => p.category))];
  const farmers = [...new Set(products.map(p => p.farmerName))];

  return (
    <motion.div
      className="product-filters"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="filters-row">
        <div className="filter-group">
          <label htmlFor="filter-search" className="filter-label">
            <Search2 size={16} /> Search
          </label>
          <input
            type="text"
            id="filter-search"
            placeholder="Search products..."
            onChange={(e) => onFilterChange(e.target.value)}
            defaultValue=""
          />
        </div>

        <div className="filter-group">
          <label htmlFor="filter-category" className="filter-label">
            <Sun size={16} /> Category
          </label>
          <select
            id="filter-category"
            onChange={(e) => onCategoryChange(e.target.value)}
            defaultValue={selectedCategory}
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option
                key={category}
                value={category}
                selected={selectedCategory === category}
              >
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filter-farmer" className="filter-label">
            <Leaf size={16} /> Farmer
          </label>
          <select
            id="filter-farmer"
            onChange={(e) => onFarmerChange(e.target.value)}
            defaultValue={selectedFarmer}
          >
            <option value="">All Farmers</option>
            {farmers.map((farmer) => (
              <option
                key={farmer}
                value={farmer}
                selected={selectedFarmer === farmer}
              >
                {farmer}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-group sort-group">
        <label htmlFor="filter-sort" className="filter-label">
          <SortAlphaDown size={16} /> Sort
        </label>
        <select
          id="filter-sort"
          onChange={(e) => onFilterChange(e.target.value)}
          defaultValue=""
        >
          <option value="relevance">Relevance</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>
      </div>
    </motion.div>
  );
};

export default ProductFilters;