import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Tag,
  Heart,
  ShoppingCart,
  Truck,
  Leaf,
  Sparkles,
  ChevronDown,
  X,
} from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { WishlistContext } from '../../context/WishlistContext';

const allProducts = [
  {
    id: 'rec-1',
    name: 'Organic Alphonso Mangoes',
    price: 299,
    originalPrice: 399,
    unit: 'kg',
    image: '🥭',
    farmer: 'Ratnagiri Orchards',
    category: 'Fruits',
    inStock: true,
    discount: 25,
    tags: ['seasonal', 'organic', 'premium'],
  },
  {
    id: 'rec-2',
    name: 'Fresh Organic Strawberries',
    price: 189,
    unit: '500g',
    image: '🍓',
    farmer: 'Mahabaleshwar Berry Farm',
    category: 'Fruits',
    inStock: true,
    discount: 10,
    tags: ['seasonal', 'organic'],
  },
  {
    id: 'rec-3',
    name: 'Baby Spinach Leaves',
    price: 69,
    unit: '200g',
    image: '🥬',
    farmer: 'Green Valley Farms',
    category: 'Vegetables',
    inStock: true,
    discount: 0,
    tags: ['organic', 'healthy'],
  },
  {
    id: 'rec-4',
    name: 'Organic Avocados',
    price: 249,
    originalPrice: 320,
    unit: '4 pcs',
    image: '🥑',
    farmer: 'Tropical Fruit Co.',
    category: 'Fruits',
    inStock: false,
    discount: 22,
    tags: ['organic', 'healthy', 'premium'],
  },
  {
    id: 'rec-5',
    name: 'Fresh Basil Leaves',
    price: 45,
    unit: 'bunch',
    image: '🌿',
    farmer: 'Herb Garden Co.',
    category: 'Herbs',
    inStock: true,
    discount: 0,
    tags: ['organic', 'herbs'],
  },
  {
    id: 'rec-6',
    name: 'Organic Sweet Corn',
    price: 89,
    unit: '6 pcs',
    image: '🌽',
    farmer: 'Golden Fields Farm',
    category: 'Vegetables',
    inStock: true,
    discount: 15,
    tags: ['organic', 'seasonal'],
  },
  {
    id: 'rec-7',
    name: 'Farm Fresh Eggs',
    price: 89,
    originalPrice: 110,
    unit: '12 pcs',
    image: '🥚',
    farmer: 'Happy Hen Farm',
    category: 'Dairy & Eggs',
    inStock: true,
    discount: 19,
    tags: ['organic', 'protein'],
  },
  {
    id: 'rec-8',
    name: 'Organic Whole Wheat Flour',
    price: 120,
    unit: '5 kg',
    image: '🌾',
    farmer: 'Golden Grains Mill',
    category: 'Pantry',
    inStock: true,
    discount: 0,
    tags: ['organic', 'staples'],
  },
  {
    id: 'rec-9',
    name: 'Cold Pressed Coconut Oil',
    price: 349,
    originalPrice: 420,
    unit: '1 L',
    image: '🥥',
    farmer: 'Coastal Oil Works',
    category: 'Pantry',
    inStock: true,
    discount: 17,
    tags: ['organic', 'healthy', 'premium'],
  },
  {
    id: 'rec-10',
    name: 'Organic Turmeric Powder',
    price: 189,
    unit: '200g',
    image: '🟡',
    farmer: 'Spice Route Co.',
    category: 'Spices',
    inStock: true,
    discount: 5,
    tags: ['organic', 'healthy', 'spices'],
  },
  {
    id: 'rec-11',
    name: 'Fresh Paneer',
    price: 149,
    unit: '200g',
    image: '🧀',
    farmer: 'Pure Dairy Farm',
    category: 'Dairy & Eggs',
    inStock: true,
    discount: 0,
    tags: ['protein', 'fresh'],
  },
  {
    id: 'rec-12',
    name: 'Organic Green Tea',
    price: 299,
    originalPrice: 380,
    unit: '100g',
    image: '🍵',
    farmer: 'Misty Mountain Tea',
    category: 'Beverages',
    inStock: true,
    discount: 21,
    tags: ['organic', 'healthy', 'premium'],
  },
];

const categories = ['All', 'Fruits', 'Vegetables', 'Herbs', 'Dairy & Eggs', 'Pantry', 'Spices', 'Beverages'];
const allTags = ['seasonal', 'organic', 'premium', 'healthy', 'protein', 'staples', 'herbs', 'spices'];

export default function Recommendations() {
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTags, setSelectedTags] = useState([]);
  const [showTagFilter, setShowTagFilter] = useState(false);

  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesTags = selectedTags.length === 0 || selectedTags.every(tag => product.tags.includes(tag));
      return matchesSearch && matchesCategory && matchesTags;
    });
  }, [searchTerm, selectedCategory, selectedTags]);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const handleTagClick = (tag) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedTags([]);
  };

  const hasActiveFilters = searchTerm || selectedCategory !== 'All' || selectedTags.length > 0;

  return (
    <div className="customer-recommendations">
      <div className="section-header">
        <div>
          <h2 className="section-title">Recommended for You</h2>
          <p className="section-subtitle">Personalized picks based on your preferences</p>
        </div>
      </div>

      {/* Search and Filters */}
      <motion.div
        className="recommendations-toolbar"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search products, farmers, categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <button
            className={`btn-secondary ${showTagFilter ? 'active' : ''}`}
            onClick={() => setShowTagFilter(!showTagFilter)}
          >
            <Tag size={16} /> Tags
            <ChevronDown size={14} />
          </button>
        </div>
        {hasActiveFilters && (
          <button className="btn-secondary" onClick={clearFilters}>
            <X size={16} /> Clear Filters
          </button>
        )}
      </motion.div>

      {/* Tag Filter Dropdown */}
      <AnimatePresence>
        {showTagFilter && (
          <motion.div
            className="tag-filter-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="tag-filter-header">
              <span>Filter by Tags</span>
              <button className="btn-icon" onClick={() => setShowTagFilter(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="tag-list">
              {allTags.map(tag => (
                <button
                  key={tag}
                  className={`tag-pill ${selectedTags.includes(tag) ? 'active' : ''}`}
                  onClick={() => handleTagClick(tag)}
                >
                  {tag}
                  {selectedTags.includes(tag) && <X size={12} />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Count */}
      <motion.div
        className="results-info"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <span>{filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found</span>
      </motion.div>

      {/* Product Grid */}
      <motion.div
        className="recommendations-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <AnimatePresence>
          {filteredProducts.map((product, index) => (
            <motion.article
              key={product.id}
              className="recommendation-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="recommendation-image" style={{ fontSize: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)' }}>
                {product.image}
              </div>
              {product.discount > 0 && (
                <div className="recommendation-badge">
                  {product.discount}% OFF
                </div>
              )}
              {!product.inStock && (
                <div className="recommendation-badge out-of-stock">
                  Out of Stock
                </div>
              )}
              <div className="recommendation-body">
                <div className="recommendation-meta">
                  <span className="recommendation-category">{product.category}</span>
                  {product.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="recommendation-tag">#{tag}</span>
                  ))}
                </div>
                <h4 className="recommendation-title">{product.name}</h4>
                <p className="recommendation-farmer">{product.farmer}</p>
                <div className="recommendation-price-row">
                  <span className="recommendation-price">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="recommendation-original-price">₹{product.originalPrice}</span>
                  )}
                  <span className="recommendation-unit">/{product.unit}</span>
                </div>
                <div className="recommendation-actions">
                  <button
                    className={`btn-icon ${!product.inStock ? 'disabled' : ''}`}
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                    aria-label="Add to cart"
                  >
                    <ShoppingCart size={16} />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    className={`btn-icon ${isInWishlist(product.id) ? 'active' : ''}`}
                    onClick={() => toggleWishlist(product)}
                    aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart size={16} />
                    <span>{isInWishlist(product.id) ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </div>
              {product.tags.includes('seasonal') && (
                <div className="seasonal-indicator">
                  <Leaf size={14} /> Seasonal Pick
                </div>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProducts.length === 0 && (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="empty-state-icon" style={{ fontSize: '64px' }}>🔍</div>
          <h3 className="empty-state-title">No products match your filters</h3>
          <p className="empty-state-text">
            Try adjusting your search or filter criteria to find what you're looking for.
          </p>
          <button className="btn-primary" onClick={clearFilters}>
            <X size={16} /> Clear All Filters
          </button>
        </motion.div>
      )}

      {/* Why These Recommendations */}
      <motion.div
        className="recommendations-explanation"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="explanation-header">
          <Sparkles size={20} />
          <h3>Why these recommendations?</h3>
        </div>
        <div className="explanation-reasons">
          <div className="reason">
            <Leaf size={18} />
            <div>
              <strong>Seasonal Freshness</strong>
              <p>Prioritizing in-season produce for best taste and value</p>
            </div>
          </div>
          <div className="reason">
            <Truck size={18} />
            <div>
              <strong>Local Farmers</strong>
              <p>Supporting nearby farms for fresher delivery</p>
            </div>
          </div>
          <div className="reason">
            <Heart size={18} />
            <div>
              <strong>Your Preferences</strong>
              <p>Based on your past orders and saved items</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}