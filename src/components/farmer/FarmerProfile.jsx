import { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';

function FarmerProfile({ user, onSaveProfile }) {
  const [form, setForm] = useState({
    fullName: user?.fullName || 'Ramesh Patel',
    email: user?.email || 'ramesh@kisansetu.demo',
    mobile: user?.mobile || '9876543210',
    farmName: user?.farmName || 'Patel Organic Farms',
    state: user?.state || 'Maharashtra',
    district: user?.district || 'Nashik',
    village: user?.village || 'Pimpalgaon',
    farmingCategory: user?.farmingCategory || 'Vegetables',
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (field) => (e) => {
    setSaved(false);
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveProfile(form);
    setSaved(true);
  };

  return (
    <div className="ks-fd-panel">
      <div className="ks-fd-panel__header">
        <div>
          <h3>Farmer Profile</h3>
          <p className="ks-fd-muted">
            Update your farm and contact details (saved in localStorage).
          </p>
        </div>
      </div>

      <form className="ks-fd-form" onSubmit={handleSubmit}>
        {saved && (
          <div className="ks-auth-alert ks-auth-alert--success" role="status">
            Profile updated and saved to localStorage!
          </div>
        )}

        <div className="ks-fd-form-grid">
          <Input
            id="prof-name"
            label="Farmer Name"
            value={form.fullName}
            onChange={handleChange('fullName')}
          />
          <Input
            id="prof-farm"
            label="Farm Name"
            value={form.farmName}
            onChange={handleChange('farmName')}
          />
        </div>

        <div className="ks-fd-form-grid">
          <Input
            id="prof-email"
            label="Email"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
          />
          <Input
            id="prof-mobile"
            label="Mobile Number"
            type="tel"
            value={form.mobile}
            onChange={handleChange('mobile')}
          />
        </div>

        <div className="ks-fd-form-grid ks-fd-form-grid--3">
          <Input
            id="prof-state"
            label="State"
            value={form.state}
            onChange={handleChange('state')}
          />
          <Input
            id="prof-district"
            label="District"
            value={form.district}
            onChange={handleChange('district')}
          />
          <Input
            id="prof-village"
            label="Village"
            value={form.village}
            onChange={handleChange('village')}
          />
        </div>

        <div className="ks-select-group">
          <label htmlFor="prof-category" className="ks-input-label">
            Farming Category
          </label>
          <select
            id="prof-category"
            className="ks-select-field"
            value={form.farmingCategory}
            onChange={handleChange('farmingCategory')}
          >
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
            <option value="Grains">Grains</option>
            <option value="Pulses">Pulses</option>
            <option value="Spices">Spices</option>
            <option value="Dairy Products">Dairy Products</option>
          </select>
        </div>

        <div>
          <Button type="submit" variant="primary">
            Save Profile
          </Button>
        </div>
      </form>
    </div>
  );
}

export default FarmerProfile;
