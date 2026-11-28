import { motion } from 'framer-motion';
import { User, MapPin, Truck, Award, ArrowRight, Store } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { ProductContext } from '../../context/ProductContext';
import './FarmerInfoCard.css';

const FarmerInfoCard = ({ farmerName, location, farmerId, productCount }) => {
  const navigate = useNavigate();
  const { products } = useContext(ProductContext);

  const farmerProducts = products.filter(p => p.farmerName === farmerName);
  const productCountDisplay = productCount || farmerProducts.length;

  const handleViewFarmerProducts = () => {
    navigate(`/marketplace?farmer=${encodeURIComponent(farmerName)}`);
  };

  const formatLocation = (loc) => {
    const parts = loc.split(', ');
    if (parts.length >= 3) {
      return { village: parts[0], district: parts[1], state: parts[2] };
    }
    return { village: loc, district: '', state: '' };
  };

  const loc = formatLocation(location);

  return (
    <motion.div
      className="farmer-info-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="farmer-header">
        <div className="farmer-avatar">
          <User size={28} />
        </div>
        <div className="farmer-basic">
          <h3 className="farmer-name">{farmerName}</h3>
          <div className="farmer-location">
            <MapPin size={14} />
            <span>{loc.village}</span>
            {loc.district && <span>, {loc.district}</span>}
            {loc.state && <span>, {loc.state}</span>}
          </div>
        </div>
      </div>

      <div className="farmer-stats">
        <div className="stat">
          <Truck size={18} />
          <div>
            <span className="stat-value">{productCountDisplay}</span>
            <span className="stat-label">Products</span>
          </div>
        </div>
        <div className="stat">
          <Award size={18} />
          <div>
            <span className="stat-value">Verified</span>
            <span className="stat-label">Farmer</span>
          </div>
        </div>
        <div className="stat">
          <Store size={18} />
          <div>
            <span className="stat-value">Direct</span>
            <span className="stat-label">From Farm</span>
          </div>
        </div>
      </div>

      <button
        className="view-farmer-btn"
        onClick={handleViewFarmerProducts}
      >
        <ArrowRight size={16} />
        View Farmer's Products
      </button>
    </motion.div>
  );
};

export default FarmerInfoCard;