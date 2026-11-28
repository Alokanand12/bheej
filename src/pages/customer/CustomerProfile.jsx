import { motion } from 'framer-motion';
import { useState, useContext } from 'react';
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Camera,
  Save,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

export default function CustomerProfile() {
  const { user, updateProfile, changePassword } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });
  const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });
  const [isSaving, setIsSaving] = useState(false);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setProfileMessage({ type: '', text: '' });

    try {
      await updateProfile(profileForm);
      setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setProfileMessage({ type: 'error', text: error.message || 'Failed to update profile' });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setPasswordMessage({ type: '', text: '' });

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'New passwords do not match' });
      setIsSaving(false);
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: 'Password must be at least 8 characters' });
      setIsSaving(false);
      return;
    }

    try {
      await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPasswordMessage({ type: 'success', text: 'Password changed successfully!' });
    } catch (error) {
      setPasswordMessage({ type: 'error', text: error.message || 'Failed to change password' });
    } finally {
      setIsSaving(false);
    }
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="customer-profile">
      <div className="section-header">
        <div>
          <h2 className="section-title">My Profile</h2>
          <p className="section-subtitle">Manage your personal information and security</p>
        </div>
      </div>

      <motion.div
        className="profile-layout"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Profile Sidebar */}
        <aside className="profile-sidebar">
          <div className="profile-avatar-section">
            <div className="avatar-large" style={{ fontSize: '64px' }}>
              {user?.avatar || getInitials(user?.name || 'User')}
            </div>
            <button className="btn-secondary btn-avatar-edit">
              <Camera size={16} /> Change Photo
            </button>
            <p className="avatar-hint">JPG, PNG up to 5MB</p>
          </div>
          <div className="profile-user-info">
            <h3>{user?.name || 'User'}</h3>
            <p className="user-email">{user?.email || 'email@example.com'}</p>
            <p className="user-member-since">
              Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : '2024'}
            </p>
          </div>
          <nav className="profile-nav">
            <button
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <User size={18} />
              <span>Profile Information</span>
            </button>
            <button
              className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <Lock size={18} />
              <span>Password & Security</span>
            </button>
          </nav>
        </aside>

        {/* Profile Content */}
        <main className="profile-content">
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSubmit} className="profile-form" noValidate>
              <div className="form-section">
                <h3>Personal Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name <span style={{ color: 'var(--color-error)' }}>*</span></label>
                    <input
                      type="text"
                      name="name"
                      value={profileForm.name}
                      onChange={handleProfileChange}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address <span style={{ color: 'var(--color-error)' }}>*</span></label>
                    <input
                      type="email"
                      name="email"
                      value={profileForm.email}
                      onChange={handleProfileChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={profileForm.phone}
                    onChange={handleProfileChange}
                    className="form-input"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              {profileMessage.text && (
                <motion.div
                  className={`form-message ${profileMessage.type}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {profileMessage.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  <span>{profileMessage.text}</span>
                </motion.div>
              )}

              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={isSaving}>
                  <Save size={16} />
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
                <button type="button" className="btn-secondary" onClick={() => setProfileForm({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' })}>
                  Reset
                </button>
              </div>
            </form>
          )}

          {activeTab === 'security' && (
            <form onSubmit={handlePasswordSubmit} className="profile-form" noValidate>
              <div className="form-section">
                <h3>Change Password</h3>
                <p className="form-section-hint">Your password must be at least 8 characters long.</p>

                <div className="form-group">
                  <label className="form-label">Current Password <span style={{ color: 'var(--color-error)' }}>*</span></label>
                  <div className="password-input-wrapper">
                    <input
                      type={showCurrentPassword ? 'text' : 'password'}
                      name="currentPassword"
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordChange}
                      className="form-input"
                      required
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
                    >
                      {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">New Password <span style={{ color: 'var(--color-error)' }}>*</span></label>
                  <div className="password-input-wrapper">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      name="newPassword"
                      value={passwordForm.newPassword}
                      onChange={handlePasswordChange}
                      className="form-input"
                      required
                      autoComplete="new-password"
                      minLength={8}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                    >
                      {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <div className="password-strength">
                    <div className="strength-bar">
                      <motion.div
                        className="strength-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${getPasswordStrength(passwordForm.newPassword) * 25}%` }}
                      />
                    </div>
                    <span className="strength-text">{getPasswordStrengthText(passwordForm.newPassword)}</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Confirm New Password <span style={{ color: 'var(--color-error)' }}>*</span></label>
                  <div className="password-input-wrapper">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={passwordForm.confirmPassword}
                      onChange={handlePasswordChange}
                      className="form-input"
                      required
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              {passwordMessage.text && (
                <motion.div
                  className={`form-message ${passwordMessage.type}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {passwordMessage.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  <span>{passwordMessage.text}</span>
                </motion.div>
              )}

              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={isSaving}>
                  <Save size={16} />
                  {isSaving ? 'Updating...' : 'Change Password'}
                </button>
                <button type="button" className="btn-secondary" onClick={() => setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })}>
                  Clear
                </button>
              </div>
            </form>
          )}
        </main>
      </motion.div>
    </div>
  );
}

function getPasswordStrength(password) {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  return strength;
}

function getPasswordStrengthText(password) {
  if (!password) return '';
  const strength = getPasswordStrength(password);
  const texts = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
  return texts[strength] || '';
}