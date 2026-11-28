import { motion } from 'framer-motion';
import GlassProductCard from './GlassProductCard';
import './ProductGrid.css';

const ProductGrid = ({ products, inWishlist, onToggleWishlist, onAddToCart, selectedProducts = [], onSelect }) => {
  return (
    <motion.section
      className="product-grid"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid-header">
        <h2>Products</h2>
      </div>

      <div className="grid-container">
        {products.map((product) => (
          <motion.article
            key={product.id}
            className="grid-product-card"
            selected={selectedProducts.includes(product.id)}
            onClick={() => onSelect(product)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: products.indexOf(product) * 0.05 }}
          >
            <GlassProductCard
              product={product}
              inWishlist={inWishlist}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              selected={selectedProducts.includes(product.id)}
            />
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
};

export default ProductGrid;