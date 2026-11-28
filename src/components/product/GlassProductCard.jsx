import { motion } from 'framer-motion';
import { ShoppingCartPlus, Heart } from 'lucide-react';
import './GlassProductCard.css';

const getPriceDisplay = (product) => {
  const pricePerKg = product.pricePerKg;
  const pricePerL = product.pricePerL;
  const pricePerDozen = product.pricePerDozen;
  const pricePerGarland = product.pricePerGarland;
  const pricePerBunch = product.pricePerBunch;

  if (pricePerKg !== undefined && pricePerKg !== null) {
    return `₹${pricePerKg}/kg`;
  }
  if (pricePerL !== undefined && pricePerL !== null) {
    return `₹${pricePerL}/L`;
  }
  if (pricePerDozen !== undefined && pricePerDozen !== null) {
    return `₹${pricePerDozen}/dozen`;
  }
  if (pricePerGarland !== undefined && pricePerGarland !== null) {
    return `₹${pricePerGarland}/garland`;
  }
  if (pricePerBunch !== undefined && pricePerBunch !== null) {
    return `₹${pricePerBunch}/bunch`;
  }
  return '₹0/kg';
};

const GlassProductCard = ({ product, inWishlist, onToggleWishlist, onAddToCart, selected, onSelect }) => {
  return (
    <motion.div
      className="glass-product-card"
      selected={selected}
      onClick={() => onSelect(product)}
      whileHover="hover"
      whileTap="tap"
      transition={0.2}
    >
      <div className="glass-product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="glass-product-image"
        />
      </div>

      <div className="glass-product-info">
        <div className="glass-product-category">
          {product.category}
        </div>

        <h3 className="glass-product-name">
          {product.name}
        </h3>

        <p className="glass-product-farmer">
          {product.farmerName}
        </p>

        <div className="glass-product-price">
          {getPriceDisplay(product)}
        </div>
      </div>

      <div className="glass-product-actions">
        <button
          className="glass-wishlist-btn"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          aria-label={inWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {inWishlist(product.id) ? (
            <Heart size={16} className="filled" />
          ) : (
            <Heart size={16} />
          )}
        </button>

        <button
          className="glass-cart-btn"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
        >
          <ShoppingCartPlus size={14} /> Add to cart
        </button>
      </div>
    </motion.div>
  );
};

export default GlassProductCard;