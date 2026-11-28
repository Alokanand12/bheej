import { motion, AnimatePresence } from 'framer-motion';
import { useContext } from 'react';
import {
  Heart,
  ShoppingCart,
  Tag,
  Trash2,
  Share2,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { WishlistContext } from '../../context/WishlistContext';
import { CartContext } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const mockProducts = [
  {
    id: '1',
    name: 'Organic Alphonso Mangoes',
    price: 299,
    originalPrice: 399,
    unit: 'kg',
    image: '🥭',
    farmer: 'Ratnagiri Orchards',
    category: 'Fruits',
    inStock: true,
    discount: 25,
  },
  {
    id: '2',
    name: 'Fresh Organic Strawberries',
    price: 189,
    unit: '500g',
    image: '🍓',
    farmer: 'Mahabaleshwar Berry Farm',
    category: 'Fruits',
    inStock: true,
    discount: 10,
  },
  {
    id: '3',
    name: 'Baby Spinach Leaves',
    price: 69,
    unit: '200g',
    image: '🥬',
    farmer: 'Green Valley Farms',
    category: 'Vegetables',
    inStock: true,
    discount: 0,
  },
  {
    id: '4',
    name: 'Organic Avocados',
    price: 249,
    originalPrice: 320,
    unit: '4 pcs',
    image: '🥑',
    farmer: 'Tropical Fruit Co.',
    category: 'Fruits',
    inStock: false,
    discount: 22,
  },
  {
    id: '5',
    name: 'Fresh Basil Leaves',
    price: 45,
    unit: 'bunch',
    image: '🌿',
    farmer: 'Herb Garden Co.',
    category: 'Herbs',
    inStock: true,
    discount: 0,
  },
  {
    id: '6',
    name: 'Organic Sweet Corn',
    price: 89,
    unit: '6 pcs',
    image: '🌽',
    farmer: 'Golden Fields Farm',
    category: 'Vegetables',
    inStock: true,
    discount: 15,
  },
];

export default function Wishlist() {
  const { items, removeFromWishlist, toggleWishlist, isInWishlist, clearWishlist, totalItems } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    // Optionally remove from wishlist when added to cart
    // removeFromWishlist(product.id);
  };

  const handleShareWishlist = () => {
    const wishlistData = items.map(p => `${p.name} - ₹${p.price}/${p.unit}`).join('\n');
    navigator.clipboard.writeText(`My KisanSetu Wishlist:\n${wishlistData}`);
    alert('Wishlist copied to clipboard!');
  };

  if (items.length === 0) {
    return (
      <div className="customer-wishlist">
        <div className="section-header">
          <h2 className="section-title">My Wishlist</h2>
          <p className="section-subtitle">Save your favorite products for later</p>
        </div>
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="empty-state-icon" style={{ fontSize: '64px' }}>❤️</div>
          <h3 className="empty-state-title">Your wishlist is empty</h3>
          <p className="empty-state-text">
            Found something you love? Click the heart icon on any product to save it here for later.
          </p>
          <a href="/marketplace" className="btn-primary">
            <ShoppingCart size={16} /> Start Shopping
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="customer-wishlist">
      <div className="section-header">
        <div>
          <h2 className="section-title">My Wishlist</h2>
          <p className="section-subtitle">{totalItems} item{totalItems !== 1 ? 's' : ''} saved for later</p>
        </div>
        <div className="section-actions">
          <button className="btn-secondary" onClick={handleShareWishlist}>
            <Share2 size={16} /> Share
          </button>
          <button className="btn-secondary" onClick={clearWishlist}>
            <Trash2 size={16} /> Clear All
          </button>
        </div>
      </div>

      <motion.div
        className="wishlist-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <AnimatePresence>
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              className="wishlist-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="wishlist-card-image" style={{ fontSize: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)' }}>
                {item.image}
              </div>
              {item.discount > 0 && (
                <div className="wishlist-badge" style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--color-error)', color: 'white', padding: '4px 8px', borderRadius: 'var(--radius-sm)', fontSize: '12px', fontWeight: '600' }}>
                  {item.discount}% OFF
                </div>
              )}
              {!item.inStock && (
                <div className="wishlist-badge" style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--color-text-secondary)', color: 'white', padding: '4px 8px', borderRadius: 'var(--radius-sm)', fontSize: '12px', fontWeight: '600' }}>
                  Out of Stock
                </div>
              )}
              <div className="wishlist-card-body">
                <span className="wishlist-card-category">{item.category}</span>
                <h4 className="wishlist-card-title">{item.name}</h4>
                <p className="wishlist-card-farmer">{item.farmer}</p>
                <div className="wishlist-card-price-row">
                  <span className="wishlist-card-price">₹{item.price}</span>
                  {item.originalPrice && (
                    <span className="wishlist-card-original-price">₹{item.originalPrice}</span>
                  )}
                  <span className="wishlist-card-unit">/{item.unit}</span>
                </div>
                <div className="wishlist-card-actions">
                  <button
                    className={`btn-icon ${!item.inStock ? 'disabled' : ''}`}
                    onClick={() => handleAddToCart(item)}
                    disabled={!item.inStock}
                    aria-label="Add to cart"
                  >
                    <ShoppingCart size={16} />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    className="btn-icon remove"
                    onClick={() => removeFromWishlist(item.id)}
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={16} />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {items.some(item => !item.inStock) && (
        <motion.div
          className="dashboard-section out-of-stock-notice"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#FFF4E5', borderRadius: 'var(--radius-md)', border: '1px solid #FEF3E2' }}>
            <AlertCircle size={20} style={{ color: 'var(--color-accent)' }} />
            <div>
              <p style={{ fontWeight: 600, color: '#B45309' }}>Some items are out of stock</p>
              <p style={{ fontSize: '14px', color: '#B45309' }}>We'll notify you when they're back. Enable notifications in Settings.</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}