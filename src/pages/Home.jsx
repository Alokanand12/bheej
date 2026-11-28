import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Leaf,
  MapPin,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Sprout,
  TrendingUp,
  Truck,
  Users,
} from 'lucide-react';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import productsData from '../data/products';
import categoriesData from '../data/categories';
import './Home.css';

const TESTIMONIALS = [
  {
    id: 't-1',
    quote:
      'Listing my onion and tomato harvest directly helps me connect with local buyers without middlemen.',
    author: 'Ramesh Patel',
    role: 'Farmer, Nashik (Demo)',
  },
  {
    id: 't-2',
    quote:
      'The produce arrives fresh and I can see which farm and region my vegetables come from.',
    author: 'Ananya Sharma',
    role: 'Individual Customer, Pune (Demo)',
  },
  {
    id: 't-3',
    quote:
      'Ordering grains and spices in bulk directly from regional growers simplifies our kitchen procurement.',
    author: 'Vikram Mehta',
    role: 'Bulk Buyer, Bengaluru (Demo)',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addedId, setAddedId] = useState(null);
  const { setItems } = useCart();

  const categoryNames = ['All', ...categoriesData.map((cat) => cat.name)];

  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.location.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const el = document.getElementById('featured-products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }
      return [...prev, { ...product, price: product.pricePerKg, quantity: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <div className="ks-home">
      {/* 1. Hero Section */}
      <motion.section
        className="ks-hero"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div>
          <span className="ks-section__eyebrow">Indian AgriTech Marketplace</span>
          <h1 className="ks-hero__title">Fresh From Farms. Fair For Everyone.</h1>
          <p className="ks-hero__subtitle">
            Bringing India&apos;s farmers and consumers closer through a smarter
            agricultural marketplace.
          </p>

          <div className="ks-hero__actions">
            <Link to="/marketplace">
              <Button variant="primary">Explore Marketplace</Button>
            </Link>
            <Link to="/register?role=farmer">
              <Button variant="outline">Sell Your Products</Button>
            </Link>
          </div>

          <div className="ks-hero__trust">
            <span className="ks-hero__trust-item">
              <Sprout size={18} className="ks-hero__trust-icon" aria-hidden="true" />
              Direct from farmers
            </span>
            <span className="ks-hero__trust-item">
              <Leaf size={18} className="ks-hero__trust-icon" aria-hidden="true" />
              Fresh farm produce
            </span>
            <span className="ks-hero__trust-item">
              <Users size={18} className="ks-hero__trust-icon" aria-hidden="true" />
              Transparent pricing
            </span>
          </div>
        </div>

        <div className="ks-hero__media-wrap">
          <div className="ks-hero__media">
            <img
              src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&w=1000&q=80"
              alt="Indian farmer inspecting fresh crops in an agricultural field"
              className="ks-hero__image"
            />
          </div>

          <motion.div
            className="ks-hero__float ks-hero__float--top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
          >
            <span className="ks-hero__float-icon" aria-hidden="true">
              <Sprout size={16} />
            </span>
            <span>Direct from farmers</span>
          </motion.div>

          <motion.div
            className="ks-hero__float ks-hero__float--bottom"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.45 }}
          >
            <span className="ks-hero__float-icon" aria-hidden="true">
              <Leaf size={16} />
            </span>
            <span>Transparent pricing</span>
          </motion.div>
        </div>
      </motion.section>

      {/* 2. Search Section */}
      <motion.section
        className="ks-search-box"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <form className="ks-search-form" onSubmit={handleSearchSubmit}>
          <div className="ks-search-input-wrap">
            <Search size={18} className="ks-search-icon" aria-hidden="true" />
            <input
              type="text"
              className="ks-search-input"
              placeholder="Search vegetables, fruits, grains..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search agricultural products"
            />
          </div>
          <Button type="submit" variant="primary">
            Search
          </Button>
        </form>

        <div className="ks-filter-pills" role="group" aria-label="Category quick filters">
          {categoryNames.map((catName) => (
            <button
              key={catName}
              type="button"
              className={`ks-filter-pill ${
                selectedCategory === catName ? 'ks-filter-pill--active' : ''
              }`}
              onClick={() => setSelectedCategory(catName)}
            >
              {catName}
            </button>
          ))}
        </div>
      </motion.section>

      <hr className="ks-section__divider" />

      {/* 3. Categories Section */}
      <motion.section
        className="ks-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
      >
        <div className="ks-section__header">
          <span className="ks-section__eyebrow">Browse by Category</span>
          <h2>Fresh From Indian Farms</h2>
          <p className="ks-section__subtitle">
            Select a category to filter featured sample produce below.
          </p>
        </div>

        <div className="ks-categories-grid">
          {categoriesData.map((category) => (
            <motion.button
              key={category.id}
              type="button"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={`ks-category-card ${
                selectedCategory === category.name ? 'ks-category-card--active' : ''
              }`}
              onClick={() => {
                setSelectedCategory(category.name);
                const el = document.getElementById('featured-products');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="ks-category-card__media">
                <img
                  src={category.image}
                  alt={category.name}
                  className="ks-category-card__img"
                />
              </div>
              <div className="ks-category-card__body">
                <h3 className="ks-category-card__title">{category.name}</h3>
                <p className="ks-category-card__desc">{category.description}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* 4. Featured Products Section */}
      <motion.section
        id="featured-products"
        className="ks-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={fadeUp}
      >
        <div className="ks-section__header">
          <span className="ks-section__eyebrow">Sample Harvests</span>
          <h2>Featured Farm Products</h2>
          <p className="ks-section__subtitle">
            Showing {filteredProducts.length} sample listings
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}.
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <p>No sample products matched your search. Try clearing the filters.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="ks-products-grid">
            {filteredProducts.map((product) => {
              const isAdded = addedId === product.id;
              return (
                <motion.article
                  key={product.id}
                  className="ks-product-card"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="ks-product-card__media">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="ks-product-card__img"
                    />
                    <span className="ks-product-card__cat-tag">{product.category}</span>
                  </div>
                  <div className="ks-product-card__body">
                    <div className="ks-product-card__top">
                      <h3 className="ks-product-card__title">{product.name}</h3>
                      <span className="ks-product-card__price">
                        ₹{product.pricePerKg}
                        <span className="ks-product-card__unit">/kg</span>
                      </span>
                    </div>
                    <div className="ks-product-card__meta">
                      <span>Farmer: {product.farmerName}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={12} aria-hidden="true" />
                        {product.location}
                      </span>
                    </div>
                    <div className="ks-product-card__actions">
                      <Button
                        variant="primary"
                        onClick={() => handleAddToCart(product)}
                        style={{ padding: '0.5rem 0.65rem', fontSize: '0.85rem' }}
                      >
                        {isAdded ? (
                          <>
                            <Check size={14} aria-hidden="true" /> Added
                          </>
                        ) : (
                          <>
                            <ShoppingCart size={14} aria-hidden="true" /> Add
                          </>
                        )}
                      </Button>
                      <Link to="/marketplace" style={{ display: 'block' }}>
                        <Button
                          variant="secondary"
                          style={{ width: '100%', padding: '0.5rem 0.65rem', fontSize: '0.85rem' }}
                        >
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </motion.section>

      <hr className="ks-section__divider" />

      {/* 5. How It Works */}
      <motion.section
        id="how-it-works"
        className="ks-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
      >
        <div className="ks-section__header">
          <span className="ks-section__eyebrow">Simple Process</span>
          <h2>How KisanSetu Works</h2>
        </div>

        <div className="ks-steps-grid">
          <div className="ks-step-card">
            <div className="ks-step-card__icon">
              <Sprout size={24} aria-hidden="true" />
            </div>
            <div className="ks-step-card__num">Step 1</div>
            <h3>Farmers List Produce</h3>
            <p className="ks-section__subtitle">
              Farmers list their harvested crops with transparent per-kg pricing and location.
            </p>
          </div>

          <div className="ks-step-card">
            <div className="ks-step-card__icon">
              <ShoppingBag size={24} aria-hidden="true" />
            </div>
            <div className="ks-step-card__num">Step 2</div>
            <h3>Buyers Discover Products</h3>
            <p className="ks-section__subtitle">
              Customers and bulk buyers browse categories and place direct orders.
            </p>
          </div>

          <div className="ks-step-card">
            <div className="ks-step-card__icon">
              <Truck size={24} aria-hidden="true" />
            </div>
            <div className="ks-step-card__num">Step 3</div>
            <h3>Doorstep Delivery</h3>
            <p className="ks-section__subtitle">
              Products are picked up and delivered through regional logistics partners.
            </p>
          </div>
        </div>
      </motion.section>

      {/* 6. Benefits Section */}
      <motion.section
        className="ks-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
      >
        <div className="ks-section__header">
          <span className="ks-section__eyebrow">Why KisanSetu</span>
          <h2>Built for Both Farmers &amp; Consumers</h2>
        </div>

        <div className="ks-benefits-grid">
          <div className="ks-benefit-panel">
            <h3>For Farmers</h3>
            <ul className="ks-benefit-panel__list">
              {[
                'Direct market access',
                'Better price opportunities',
                'More customer reach',
                'Simple product management',
              ].map((item) => (
                <li key={item} className="ks-benefit-panel__item">
                  <CheckCircle2 size={18} className="ks-benefit-panel__check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ks-benefit-panel">
            <h3>For Consumers</h3>
            <ul className="ks-benefit-panel__list">
              {[
                'Fresh farm products',
                'Transparent pricing',
                'Direct farmer connection',
                'Convenient ordering',
              ].map((item) => (
                <li key={item} className="ks-benefit-panel__item">
                  <CheckCircle2 size={18} className="ks-benefit-panel__check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.section>

      {/* 7. AI Features Preview */}
      <motion.section
        className="ks-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
      >
        <div className="ks-section__header">
          <span className="ks-section__eyebrow">Technology Preview</span>
          <h2>Smart Tools for Modern Agriculture</h2>
          <p className="ks-section__subtitle">
            Preview concepts designed to help farmers plan harvests and streamline deliveries.
          </p>
        </div>

        <div className="ks-ai-grid">
          <div className="ks-ai-card">
            <div className="ks-ai-card__icon">
              <TrendingUp size={22} aria-hidden="true" />
            </div>
            <h3>AI Demand Forecasting</h3>
            <p className="ks-section__subtitle">
              Sample crop demand trend previews to help farmers understand seasonal buyer interest.
            </p>
          </div>

          <div className="ks-ai-card">
            <div className="ks-ai-card__icon">
              <Sparkles size={22} aria-hidden="true" />
            </div>
            <h3>Smart Logistics</h3>
            <p className="ks-section__subtitle">
              Route planning concepts aimed at reducing unnecessary travel between farms and buyers.
            </p>
          </div>
        </div>

        <div className="ks-ai-actions">
          <Link to="/ai-insights">
            <Button variant="primary">Explore AI Insights</Button>
          </Link>
          <Link to="/about">
            <Button variant="outline">Learn More</Button>
          </Link>
        </div>
      </motion.section>

      {/* 8. Testimonials Section */}
      <motion.section
        className="ks-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeUp}
      >
        <div className="ks-section__header">
          <span className="ks-section__eyebrow">Community Voices (Demo)</span>
          <h2>Stories Across the Supply Chain</h2>
        </div>

        <div className="ks-testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="ks-testimonial-card">
              <p className="ks-testimonial-card__quote">&ldquo;{item.quote}&rdquo;</p>
              <div>
                <div className="ks-testimonial-card__author">{item.author}</div>
                <div className="ks-testimonial-card__role">{item.role}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 9. Final Call To Action */}
      <motion.section
        className="ks-final-cta"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <h2 className="ks-final-cta__title">Grow Your Business With KisanSetu</h2>
        <p className="ks-final-cta__subtitle">
          Join our growing network of Indian farmers, households, and bulk buyers.
        </p>
        <div className="ks-final-cta__actions">
          <Link to="/register?role=farmer">
            <Button variant="secondary" className="ks-final-cta__btn-secondary">
              Join as Farmer
            </Button>
          </Link>
          <Link to="/marketplace">
            <Button variant="outline" className="ks-final-cta__btn-outline">
              Explore Products
            </Button>
          </Link>
        </div>
      </motion.section>
    </div>
  );
}

export default Home;
