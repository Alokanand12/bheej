import { motion } from 'framer-motion';
import { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Heart,
  MapPin,
  Shield,
  Truck,
  Leaf,
  Sun,
} from 'lucide-react';
import { useContext as useReactContext } from 'react';
import './Marketplace.css';

import { ProductContext } from '../context/ProductContext';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { NotificationContext } from '../context/NotificationContext';
import { AuthContext } from '../context/AuthContext';
import ProductFilters from '../components/product/ProductFilters';
import ProductGrid from '../components/product/ProductGrid';

const MarketplacePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useReactContext(AuthContext);
  const { products, setProducts, loading, error, refreshProducts } = useReactContext(ProductContext);
  const { items: cartItems, setItems: setCartItems, totalItems } = useReactContext(CartContext);
  const { items: wishlistItems, isInWishlist, toggleWishlist } = useReactContext(WishlistContext);
  const { unreadCount, addNotification } = useReactContext(NotificationContext);

  // State for filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFarmer, setSelectedFarmer] = useState('All');
  const [locationFilter, setLocationFilter] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(Infinity);
  const [sortBy, setSortBy] = useState('newest');

  // Category and farmer options derived from products
  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const farmers = ['All', ...new Set(products.map((p) => p.farmerName))];

  // Filter and sort the products
  const filteredProducts = products.filter((product) => {
    // Search filter
    const matchesSearch = searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.farmerName.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filter
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

    // Farmer filter
    const matchesFarmer = selectedFarmer === 'All' || product.farmerName === selectedFarmer;

    // Location filter
    const matchesLocation = locationFilter === '' || product.location.toLowerCase().includes(locationFilter.toLowerCase());

    // Price filter
    const price = product.pricePerKg || 0;
    const matchesPrice = price >= minPrice && price <= maxPrice;

    return matchesSearch && matchesCategory && matchesFarmer && matchesLocation && matchesPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = a.pricePerKg || 0;
    const priceB = b.pricePerKg || 0;

    switch (sortBy) {
      case 'price-low':
        return priceA - priceB;
      case 'price-high':
        return priceB - priceA;
      case 'newest':
        // Placeholder - in a real app, sort by date
        return Math.random() - 0.5;
      case 'popular':
        // Placeholder - in a real app, sort by popularity
        return Math.random() - 0.5;
      default:
        return 0;
    }
  });

  // Update localStorage when products change
  useEffect(() => {
    setProducts(sortedProducts);
  }, [sortedProducts]);

  const handleAddToCart = (product) => {
    // Check if product already in cart
    const alreadyInCart = cartItems.some((item) => item.id === product.id);

    if (alreadyInCart) {
      addNotification({
        title: 'Already in Cart',
        message: `${product.name} is already in your cart`,
        type: 'warning',
      });
      return;
    }

    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.pricePerKg,
      quantity: 1,
      farmerName: product.farmerName,
      image: product.image,
    };

    setCartItems((prev) => [...prev, cartItem]);
    addNotification({
      title: 'Added to Cart',
      message: `${product.name} added to cart`,
      type: 'success',
    });
  };

  const handleToggleWishlist = (product) => {
    const alreadyInWishlist = isInWishlist(product.id);

    if (alreadyInWishlist) {
      addNotification({
        title: 'Removed from Wishlist',
        message: `${product.name} removed from wishlist`,
        type: 'info',
      });
    } else {
      addNotification({
        title: 'Added to Wishlist',
        message: `${product.name} added to wishlist`,
        type: 'success',
      });
    }

    toggleWishlist(product);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedFarmer('All');
    setLocationFilter('');
    setMinPrice(0);
    setMaxPrice(Infinity);
    setSortBy('newest');
  };

  return (
    <section className="marketplace-section">
      <div className="marketplace-container">
        {/* Header Section */}
        <header className="marketplace-header">
          <motion.h1
            className="marketplace-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            KisanSetu Marketplace
          </motion.h1>
          <motion.p
            className="marketplace-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Fresh produce from Indian farmers
          </motion.p>
        </header>

        {/* Search and Filters - using ProductFilters component */}
        <ProductFilters
          products={products}
          onFilterChange={(value) => setSearchQuery(value)}
          selectedCategory={selectedCategory}
          onCategoryChange={(value) => setSelectedCategory(value)}
          selectedFarmer={selectedFarmer}
          onFarmerChange={(value) => setSelectedFarmer(value)}
        />

        {/* Products Grid - using ProductGrid component */}
        <ProductGrid
          products={sortedProducts}
          inWishlist={isInWishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          selectedProducts={[]}
          onSelect={() => {}}
        />

        {/* Load More button */}
        {sortedProducts.length > 0 && (
          <motion-div
            className="load-more-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <button
              variant="outline"
              size="lg"
              onClick={() => window.scrollBy({ top: 500, behavior: 'smooth' })}
            >
              Load More Products
            </button>
          </motion-div>
        )}
      </div>
    </section>
  );
};

export default MarketplacePage;