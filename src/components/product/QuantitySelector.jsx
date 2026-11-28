import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import './QuantitySelector.css';

const QuantitySelector = ({
  initialQuantity = 1,
  maxQuantity = 99,
  unit = 'kg',
  pricePerUnit = 0,
  onQuantityChange
}) => {
  const [quantity, setQuantity] = useState(initialQuantity);

  const handleIncrement = () => {
    if (quantity < maxQuantity) {
      const newQuantity = quantity + 1;
      setQuantity(newQuantity);
      onQuantityChange?.(newQuantity);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      onQuantityChange?.(newQuantity);
    }
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    const clampedValue = Math.max(1, Math.min(value, maxQuantity));
    setQuantity(clampedValue);
    onQuantityChange?.(clampedValue);
  };

  const handleBlur = () => {
    const clampedValue = Math.max(1, Math.min(quantity, maxQuantity));
    setQuantity(clampedValue);
    onQuantityChange?.(clampedValue);
  };

  const totalPrice = quantity * pricePerUnit;

  return (
    <div className="quantity-selector">
      <label className="quantity-label">Quantity</label>

      <div className="quantity-controls">
        <button
          className="quantity-btn decrement"
          onClick={handleDecrement}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
        >
          <Minus size={16} />
        </button>

        <input
          type="number"
          className="quantity-input"
          value={quantity}
          onChange={handleInputChange}
          onBlur={handleBlur}
          min={1}
          max={maxQuantity}
          aria-label="Quantity"
        />

        <button
          className="quantity-btn increment"
          onClick={handleIncrement}
          disabled={quantity >= maxQuantity}
          aria-label="Increase quantity"
        >
          <Plus size={16} />
        </button>

        <span className="quantity-unit">{unit}</span>
      </div>

      {maxQuantity < 99 && (
        <p className="stock-info">
          <span className={quantity >= maxQuantity ? 'low-stock' : ''}>
            {quantity >= maxQuantity ? 'Only' : 'Available'} {maxQuantity} {unit} in stock
          </span>
        </p>
      )}

      {pricePerUnit > 0 && (
        <div className="total-price">
          Total: <strong>₹{totalPrice.toFixed(2)}</strong>
        </div>
      )}
    </div>
  );
};

export default QuantitySelector;