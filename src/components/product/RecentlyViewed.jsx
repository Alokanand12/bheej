import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCartPlus, Clock } from 'lucide-react';
import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../../context/ProductContext';
import { CartContext } from '../../context/CartContext';
import { WishlistContext } from '../../context/WishlistContext';
import { NotificationContext } from '../../context/NotificationContext';
import './RecentlyViewed.css';

const RECENTLY_VIEWED_KEY = 'kisansetu_recently_viewed';
const MAX_RECENT = 5;

const RecentlyViewed = ({ currentProductId }) => {
  const [recentProducts, setRecentProducts] = useState([]);
  const { products } = useContext(ProductContext);
  const { items: cartItems, setItems: setCartItems } = useContext(CartContext);
  const { isInWishlist, toggleWishlist } = useContext(WishlistContext);
  const { addNotification } = useContext(NotificationContext);

  useEffect(() => {
    const saved = localStorage.getItem(RECENTLY_VIEWED_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const validProducts = parsed
          .map(id => products.find(p => p.id === id))
          .filter(Boolean)
          .filter(p => p.id !== currentProductId);
        setRecentProducts(validProducts.slice(0, MAX_RECENT));
      } catch (e) {
        console.warn('Failed to parse recently viewed:', e);
      }
    }
  }, [products, currentProductId]);

  const handleAddToCart = (product) => {
    const alreadyInCart = cartItems.some(item => item.id === product.id);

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

    setCartItems(prev => [...prev, cartItem]);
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

  if (recentProducts.length === 0) return null;

  return (
    <motion.section
      className="recently-viewed"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="recent-header">
        <div className="header-left">
          <Clock size={20} />
          <h2>Recently Viewed</h2>
        </div>
      </div>

      <div className="recent-carousel">
        {recentProducts.map((product, index) => (
          <motion.article
            key={product.id}
            className="recent-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ delay: index * 0.08 }}
          >
            <Link to={`/product/${product.id}`} className="recent-link">
              <div className="recent-image-wrapper">
                <img
                  src={product.image}
                  alt={product.name}
                  className="recent-image"
                />
                <button
                  className="recent-wishlist"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleToggleWishlist(product);
                  }}
                  aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  {isInWishlist(product.id) ? (
                    <Heart size={18} className="filled" />
                  ) : (
                    <Heart size={18} />
                  )}
                </button>
              </div>

              <div className="recent-info">
                <span className="recent-category">{product.category}</span>
                <h3 className="recent-name">{product.name}</h3>
                <p className="recent-farmer">{product.farmerName}</p>
                <div className="recent-footer">
                  <span className="recent-price">₹{product.pricePerKg}/kg</span>
                  <span className="recent-location">{product.location}</span>
                </div>
              </div>
            </Link>

            <button
              className="recent-cart-btn"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleAddToCart(product);
              }}
            >
              <CartPlus size={16} /> Add to Cart
            </button>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
};

export const addToRecentlyViewed = (productId) => {
  try {
    const saved = localStorage.getItem(RECENTLY_VIEWED_KEY);
    const recent = saved ? JSON.parse(saved) : [];

    const filtered = recent.filter(id => id !== productId);
    const updated = [productId, ...filtered].slice(0, MAX_RECENT);

    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to save recently viewed:', e);
  }
};

export default RecentlyViewed;