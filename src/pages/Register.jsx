import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Building2, ShoppingBag, Sprout } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import './Register.css';

const ROLES = [
  {
    id: 'farmer',
    title: 'Farmer',
    description:
      'List your harvest directly, reach households and bulk buyers, and manage your farm produce.',
    image:
      'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&w=700&q=80',
    icon: Sprout,
  },
  {
    id: 'customer',
    title: 'Customer',
    description:
      'Discover fresh seasonal vegetables, fruits, grains, and spices directly from Indian farms.',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80',
    icon: ShoppingBag,
  },
  {
    id: 'bulk',
    title: 'Bulk Buyer',
    description:
      'Source wholesale agricultural produce directly from regional growers for your business.',
    image:
      'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=700&q=80',
    icon: Building2,
  },
];

const INITIAL_FORM = {
  fullName: '',
  businessName: '',
  contactPerson: '',
  mobile: '',
  email: '',
  password: '',
  confirmPassword: '',
  state: '',
  district: '',
  village: '',
  farmName: '',
  farmingCategory: 'Vegetables',
  deliveryAddress: '',
  businessType: 'Retailer / Grocery',
  businessAddress: '',
};

function Register() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRole = searchParams.get('role');
  const [selectedRole, setSelectedRole] = useState(
    ['farmer', 'customer', 'bulk'].includes(initialRole) ? initialRole : null
  );
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { registerUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (['farmer', 'customer', 'bulk'].includes(roleParam)) {
      setSelectedRole(roleParam);
    }
  }, [searchParams]);

  const handleSelectRole = (roleId) => {
    setSelectedRole(roleId);
    setSearchParams({ role: roleId });
    setErrors({});
    setSuccessMsg('');
  };

  const handleBackToRoles = () => {
    setSelectedRole(null);
    setSearchParams({});
    setErrors({});
    setSuccessMsg('');
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const validate = () => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[6-9]\d{9}$/;

    if (selectedRole === 'bulk') {
      if (!form.businessName.trim()) nextErrors.businessName = 'Business name is required.';
      if (!form.contactPerson.trim()) nextErrors.contactPerson = 'Contact person is required.';
      if (!form.businessAddress.trim()) nextErrors.businessAddress = 'Business address is required.';
    } else {
      if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    }

    if (!mobileRegex.test(form.mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!form.state.trim()) nextErrors.state = 'State is required.';
    if (!form.district.trim()) nextErrors.district = 'District is required.';

    if (selectedRole === 'farmer') {
      if (!form.village.trim()) nextErrors.village = 'Village is required.';
      if (!form.farmName.trim()) nextErrors.farmName = 'Farm name is required.';
    }

    if (selectedRole === 'customer') {
      if (!form.deliveryAddress.trim()) nextErrors.deliveryAddress = 'Delivery address is required.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg('');
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      const payload = {
        role: selectedRole,
        fullName: selectedRole === 'bulk' ? form.contactPerson : form.fullName,
        businessName: form.businessName,
        mobile: form.mobile.trim(),
        email: form.email.trim(),
        password: form.password,
        state: form.state.trim(),
        district: form.district.trim(),
        village: form.village.trim(),
        farmName: form.farmName.trim(),
        farmingCategory: form.farmingCategory,
        deliveryAddress: form.deliveryAddress.trim(),
        businessType: form.businessType,
        businessAddress: form.businessAddress.trim(),
      };

      const result = registerUser(payload);
      setLoading(false);

      if (result.success) {
        setSuccessMsg('Registration successful! Redirecting to your dashboard...');
        setTimeout(() => {
          navigate(result.redirectPath);
        }, 700);
      }
    }, 350);
  };

  if (!selectedRole) {
    return (
      <motion.div
        className="ks-register-page"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="ks-register-header">
          <span className="ks-section__eyebrow">Join KisanSetu</span>
          <h1>Choose Your Account Type</h1>
          <p className="ks-section__subtitle">
            Select how you would like to participate in the KisanSetu marketplace.
          </p>
        </div>

        <div className="ks-roles-grid">
          {ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <motion.div
                key={role.id}
                className="ks-role-card"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <img src={role.image} alt={role.title} className="ks-role-card__img" />
                <div className="ks-role-card__body">
                  <h3 className="ks-role-card__title">
                    <Icon size={20} aria-hidden="true" />
                    <span>{role.title}</span>
                  </h3>
                  <p className="ks-role-card__desc">{role.description}</p>
                  <Button variant="primary" onClick={() => handleSelectRole(role.id)}>
                    Continue as {role.title}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="ks-login-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </motion.div>
    );
  }

  const activeRoleObj = ROLES.find((r) => r.id === selectedRole);

  return (
    <motion.div
      className="ks-register-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="ks-reg-form-card">
        <button type="button" className="ks-reg-back-btn" onClick={handleBackToRoles}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Change Role</span>
        </button>

        <h2>{activeRoleObj?.title} Registration</h2>
        <p className="ks-section__subtitle">
          Create your demonstration {activeRoleObj?.title.toLowerCase()} account.
        </p>

        <form className="ks-reg-form" onSubmit={handleSubmit} noValidate>
          {successMsg && (
            <div className="ks-auth-alert ks-auth-alert--success" role="status">
              {successMsg}
            </div>
          )}

          {selectedRole === 'bulk' ? (
            <div className="ks-reg-grid">
              <Input
                id="reg-business-name"
                label="Business Name"
                placeholder="e.g. Annapurna Fresh Mart"
                value={form.businessName}
                onChange={handleChange('businessName')}
                error={errors.businessName}
              />
              <Input
                id="reg-contact-person"
                label="Contact Person"
                placeholder="e.g. Vikram Mehta"
                value={form.contactPerson}
                onChange={handleChange('contactPerson')}
                error={errors.contactPerson}
              />
            </div>
          ) : (
            <Input
              id="reg-full-name"
              label="Full Name"
              placeholder="e.g. Ramesh Patel"
              value={form.fullName}
              onChange={handleChange('fullName')}
              error={errors.fullName}
            />
          )}

          <div className="ks-reg-grid">
            <Input
              id="reg-mobile"
              label="Mobile Number"
              type="tel"
              placeholder="10-digit Indian mobile"
              value={form.mobile}
              onChange={handleChange('mobile')}
              error={errors.mobile}
            />
            <Input
              id="reg-email"
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange('email')}
              error={errors.email}
            />
          </div>

          <div className="ks-reg-grid">
            <Input
              id="reg-password"
              label="Password"
              type="password"
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={handleChange('password')}
              error={errors.password}
            />
            <Input
              id="reg-confirm-password"
              label="Confirm Password"
              type="password"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={handleChange('confirmPassword')}
              error={errors.confirmPassword}
            />
          </div>

          <div className="ks-reg-grid">
            <Input
              id="reg-state"
              label="State"
              placeholder="e.g. Maharashtra"
              value={form.state}
              onChange={handleChange('state')}
              error={errors.state}
            />
            <Input
              id="reg-district"
              label="District"
              placeholder="e.g. Nashik"
              value={form.district}
              onChange={handleChange('district')}
              error={errors.district}
            />
          </div>

          {selectedRole === 'farmer' && (
            <>
              <div className="ks-reg-grid">
                <Input
                  id="reg-village"
                  label="Village"
                  placeholder="e.g. Pimpalgaon"
                  value={form.village}
                  onChange={handleChange('village')}
                  error={errors.village}
                />
                <Input
                  id="reg-farm-name"
                  label="Farm Name"
                  placeholder="e.g. Patel Organic Farms"
                  value={form.farmName}
                  onChange={handleChange('farmName')}
                  error={errors.farmName}
                />
              </div>

              <div className="ks-select-group">
                <label htmlFor="reg-farming-category" className="ks-input-label">
                  Farming Category
                </label>
                <select
                  id="reg-farming-category"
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
            </>
          )}

          {selectedRole === 'customer' && (
            <Input
              id="reg-delivery-address"
              label="Delivery Address"
              placeholder="House/Flat no., Street, Landmark, Pincode"
              value={form.deliveryAddress}
              onChange={handleChange('deliveryAddress')}
              error={errors.deliveryAddress}
            />
          )}

          {selectedRole === 'bulk' && (
            <>
              <div className="ks-select-group">
                <label htmlFor="reg-business-type" className="ks-input-label">
                  Business Type
                </label>
                <select
                  id="reg-business-type"
                  className="ks-select-field"
                  value={form.businessType}
                  onChange={handleChange('businessType')}
                >
                  <option value="Retailer / Grocery">Retailer / Grocery</option>
                  <option value="Restaurant / Hotel">Restaurant / Hotel</option>
                  <option value="Food Processor">Food Processor</option>
                  <option value="Wholesaler / Distributor">Wholesaler / Distributor</option>
                </select>
              </div>

              <Input
                id="reg-business-address"
                label="Business Address"
                placeholder="Shop/Warehouse address, City, Pincode"
                value={form.businessAddress}
                onChange={handleChange('businessAddress')}
                error={errors.businessAddress}
              />
            </>
          )}

          <Button type="submit" variant="primary" loading={loading}>
            Create {activeRoleObj?.title} Account
          </Button>
        </form>

        <div className="ks-login-footer">
          Already registered? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </motion.div>
  );
}

export default Register;
