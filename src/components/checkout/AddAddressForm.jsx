import { motion } from 'framer-motion';
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AddressContext } from '../../context/AddressContext';
import { v4 as uuidv4 } from 'uuid';
import { Plus, X, Check, Home, MapPin, User, Building, Mail, Phone } from 'lucide-react';
import './Checkout.css';

const AddAddressForm = ({ showForm, onClose, onAddressAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'home',
    street: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const { addresses, addAddress, setDefaultAddress, deleteAddress } = useContext(AddressContext);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.street || !formData.city || !formData.state || !formData.pincode || !formData.phone) {
      alert('Please fill in all fields');
      return;
    }

    const newAddress = {
      id: uuidv4(),
      name: formData.name,
      type: formData.type,
      street: formData.street,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      phone: formData.phone,
      isDefault: addresses.length === 0,
    };

    addAddress(newAddress);
    setDefaultAddress(newAddress.id);

    onClose();
    onAddressAdd(newAddress);

    // Reset form
    setFormData({
      name: '',
      type: 'home',
      street: '',
      city: '',
      state: '',
      pincode: '',
      phone: '',
    });
  };

  const handleTypeChange = (e) => {
    setFormData(prev => ({
      ...prev,
      type: e.target.value,
    }));
  };

  return (
    <motion.div
      className="add-address-modal"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <div className="add-address-overlay" onClick={onClose} />

      <div className="add-address-card" onClick={(e) => e.stopPropagation()}>
        <motion.div
          className="add-address-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3>{isEditing ? 'Edit Address' : 'Add New Address'}</h3>
          <button
            className="close-form-btn"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </motion.div>

        <form onSubmit={handleSubmit} className="address-form">
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="e.g., John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Address Type</label>
              <select name="type" value={formData.type} onChange={handleTypeChange}>
                <option value="home">Home</option>
                <option value="work">Work</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Street Address</label>
              <input
                type="text"
                name="street"
                placeholder="e.g., 123 Main Street"
                value={formData.street}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                placeholder="e.g., Bangalore"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>State</label>
              <input
                type="text"
                name="state"
                placeholder="e.g., Karnataka"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Pincode</label>
              <input
                type="text"
                name="pincode"
                placeholder="e.g., 560001"
                value={formData.pincode}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="e.g., (91) 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!formData.name || !formData.street}
            >
              {isEditing ? 'Update Address' : 'Add Address'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onClose}
              disabled={isEditing}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default AddAddressForm;