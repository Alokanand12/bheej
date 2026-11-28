import { motion } from 'framer-motion';
import { useState, useContext, useEffect } from 'react';
import {
  Bell,
  Moon,
  Sun,
  Globe,
  Shield,
  Trash2,
  AlertCircle,
  CheckCircle,
  Save,
  ChevronRight,
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
];

const themes = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Globe },
];

export default function CustomerSettings() {
  const { user, deleteAccount } = useContext(AuthContext);
  const { preferences, updatePreferences } = useContext(NotificationContext);
  const [activeSection, setActiveSection] = useState('notifications');
  const [theme, setTheme] = useState('system');
  const [language, setLanguage] = useState('en');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'system';
    const savedLanguage = localStorage.getItem('language') || 'en';
    setTheme(savedTheme);
    setLanguage(savedLanguage);
    document.documentElement.setAttribute('data-theme', savedTheme === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : savedTheme
    );
  }, []);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    const actualTheme = newTheme === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : newTheme;
    document.documentElement.setAttribute('data-theme', actualTheme);
    setMessage({ type: 'success', text: 'Theme updated successfully!' });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
    setMessage({ type: 'success', text: 'Language updated successfully!' });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handlePreferenceChange = (key, value) => {
    updatePreferences({ [key]: value });
    setMessage({ type: 'success', text: 'Preference saved!' });
    setTimeout(() => setMessage({ type: '', text: '' }), 2000);
  };

  const handleDeleteAccount = async () => {
    if (deletePassword !== 'DELETE') {
      setMessage({ type: 'error', text: 'Please type DELETE to confirm' });
      return;
    }

    try {
      await deleteAccount();
      setMessage({ type: 'success', text: 'Account deleted successfully' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Failed to delete account' });
    }
  };

  const notificationPrefs = [
    {
      key: 'orderUpdates',
      label: 'Order Updates',
      description: 'Receive notifications about order status changes',
      icon: '📦',
    },
    {
      key: 'deliveryAlerts',
      label: 'Delivery Alerts',
      description: 'Get notified when your order is out for delivery',
      icon: '🚚',
    },
    {
      key: 'promotions',
      label: 'Promotions & Offers',
      description: 'Receive special offers and discount notifications',
      icon: '🎁',
    },
    {
      key: 'priceDrop',
      label: 'Price Drop Alerts',
      description: 'Get notified when wishlist items go on sale',
      icon: '💰',
    },
    {
      key: 'backInStock',
      label: 'Back in Stock',
      description: 'Be alerted when out-of-stock items return',
      icon: '🔄',
    },
    {
      key: 'weeklyDigest',
      label: 'Weekly Digest',
      description: 'Receive a weekly summary of your activity',
      icon: '📊',
    },
  ];

  const sections = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Moon },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'account', label: 'Account', icon: AlertCircle },
  ];

  return (
    <div className="customer-settings">
      <div className="section-header">
        <div>
          <h2 className="section-title">Settings</h2>
          <p className="section-subtitle">Customize your KisanSetu experience</p>
        </div>
      </div>

      {message.text && (
        <motion.div
          className={`form-message ${message.type}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 'var(--space-4)' }}
        >
          {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span>{message.text}</span>
        </motion.div>
      )}

      <motion.div
        className="settings-layout"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Settings Sidebar */}
        <aside className="settings-sidebar">
          <nav className="settings-nav">
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  className={`settings-nav-item ${activeSection === section.id ? 'active' : ''}`}
                  onClick={() => setActiveSection(section.id)}
                >
                  <Icon size={20} />
                  <span>{section.label}</span>
                  <ChevronRight size={16} />
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Settings Content */}
        <main className="settings-content">
          {/* Notifications Section */}
          {activeSection === 'notifications' && (
            <div className="settings-section">
              <h3>Notification Preferences</h3>
              <p className="section-hint">Choose what notifications you'd like to receive</p>

              <div className="settings-grid">
                {notificationPrefs.map(pref => (
                  <motion.div
                    key={pref.key}
                    className="setting-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="setting-icon">{pref.icon}</div>
                    <div className="setting-info">
                      <h4>{pref.label}</h4>
                      <p>{pref.description}</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences[pref.key] ?? true}
                        onChange={(e) => handlePreferenceChange(pref.key, e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </motion.div>
                ))}
              </div>

              <div className="settings-divider" />

              <div className="setting-group">
                <h4>Notification Channels</h4>
                <div className="channel-options">
                  <label className="channel-option">
                    <input
                      type="checkbox"
                      checked={preferences.email ?? true}
                      onChange={(e) => handlePreferenceChange('email', e.target.checked)}
                    />
                    <span>Email</span>
                    <p>Receive notifications via email</p>
                  </label>
                  <label className="channel-option">
                    <input
                      type="checkbox"
                      checked={preferences.push ?? true}
                      onChange={(e) => handlePreferenceChange('push', e.target.checked)}
                    />
                    <span>Push Notifications</span>
                    <p>Receive browser push notifications</p>
                  </label>
                  <label className="channel-option">
                    <input
                      type="checkbox"
                      checked={preferences.sms ?? false}
                      onChange={(e) => handlePreferenceChange('sms', e.target.checked)}
                    />
                    <span>SMS</span>
                    <p>Receive critical alerts via SMS</p>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Section */}
          {activeSection === 'appearance' && (
            <div className="settings-section">
              <h3>Theme</h3>
              <p className="section-hint">Choose your preferred color theme</p>

              <div className="theme-options">
                {themes.map(t => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.value}
                      className={`theme-option ${theme === t.value ? 'active' : ''}`}
                      onClick={() => handleThemeChange(t.value)}
                    >
                      <div className="theme-preview">
                        <Icon size={24} />
                      </div>
                      <div className="theme-info">
                        <h4>{t.label}</h4>
                        <p>{t.value === 'system' ? 'Matches your system setting' : `${t.label} mode always`}</p>
                      </div>
                      {theme === t.value && <CheckCircle size={20} className="theme-check" />}
                    </button>
                  );
                })}
              </div>

              <div className="settings-divider" />

              <div className="setting-group">
                <h4>Display Options</h4>
                <label className="setting-toggle">
                  <input
                    type="checkbox"
                    defaultChecked
                  />
                  <span>Compact Mode</span>
                  <p>Reduce spacing for more content on screen</p>
                </label>
                <label className="setting-toggle">
                  <input
                    type="checkbox"
                    defaultChecked
                  />
                  <span>Show Product Images</span>
                  <p>Display product images in lists and grids</p>
                </label>
                <label className="setting-toggle">
                  <input
                    type="checkbox"
                  />
                  <span>Animations</span>
                  <p>Enable UI animations and transitions</p>
                </label>
              </div>
            </div>
          )}

          {/* Language Section */}
          {activeSection === 'language' && (
            <div className="settings-section">
              <h3>Language</h3>
              <p className="section-hint">Select your preferred language</p>

              <div className="language-options">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    className={`language-option ${language === lang.code ? 'active' : ''}`}
                    onClick={() => handleLanguageChange(lang.code)}
                  >
                    <div className="language-info">
                      <span className="language-name">{lang.name}</span>
                      <span className="language-native">{lang.native}</span>
                    </div>
                    {language === lang.code && <CheckCircle size={20} className="language-check" />}
                  </button>
                ))}
              </div>

              <div className="settings-divider" />

              <div className="setting-group">
                <h4>Currency</h4>
                <div className="currency-options">
                  <label className="radio-option">
                    <input type="radio" name="currency" defaultChecked />
                    <span>₹ INR (Indian Rupee)</span>
                  </label>
                  <label className="radio-option">
                    <input type="radio" name="currency" />
                    <span>$ USD (US Dollar)</span>
                  </label>
                </div>
              </div>

              <div className="setting-group">
                <h4>Date Format</h4>
                <div className="date-format-options">
                  <label className="radio-option">
                    <input type="radio" name="dateFormat" defaultChecked />
                    <span>DD/MM/YYYY (31/12/2024)</span>
                  </label>
                  <label className="radio-option">
                    <input type="radio" name="dateFormat" />
                    <span>MM/DD/YYYY (12/31/2024)</span>
                  </label>
                  <label className="radio-option">
                    <input type="radio" name="dateFormat" />
                    <span>YYYY-MM-DD (2024-12-31)</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Privacy & Security Section */}
          {activeSection === 'privacy' && (
            <div className="settings-section">
              <h3>Privacy & Security</h3>
              <p className="section-hint">Manage your privacy settings and data</p>

              <div className="setting-group">
                <h4>Data & Privacy</h4>
                <label className="setting-toggle">
                  <input type="checkbox" defaultChecked />
                  <span>Personalized Recommendations</span>
                  <p>Allow us to use your data for personalized product suggestions</p>
                </label>
                <label className="setting-toggle">
                  <input type="checkbox" defaultChecked />
                  <span>Analytics & Usage Data</span>
                  <p>Help us improve by sharing anonymous usage statistics</p>
                </label>
                <label className="setting-toggle">
                  <input type="checkbox" />
                  <span>Marketing Communications</span>
                  <p>Receive marketing emails about new features and offers</p>
                </label>
                <label className="setting-toggle">
                  <input type="checkbox" />
                  <span>Third-party Integrations</span>
                  <p>Allow data sharing with trusted partners for better service</p>
                </label>
              </div>

              <div className="settings-divider" />

              <div className="setting-group">
                <h4>Security</h4>
                <div className="security-actions">
                  <button className="btn-secondary">
                    <Shield size={16} /> Two-Factor Authentication
                  </button>
                  <button className="btn-secondary">
                    <Shield size={16} /> Active Sessions
                  </button>
                  <button className="btn-secondary">
                    <Shield size={16} /> Login History
                  </button>
                </div>
              </div>

              <div className="settings-divider" />

              <div className="setting-group">
                <h4>Your Data</h4>
                <div className="data-actions">
                  <button className="btn-secondary">
                    <Save size={16} /> Download My Data
                  </button>
                  <button className="btn-secondary">
                    <Save size={16} /> Request Data Deletion
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Account Section */}
          {activeSection === 'account' && (
            <div className="settings-section">
              <h3>Account Management</h3>
              <p className="section-hint">Manage your account settings</p>

              <div className="setting-group">
                <h4>Account Information</h4>
                <div className="account-info">
                  <div className="info-row">
                    <span className="info-label">Email</span>
                    <span className="info-value">{user?.email || 'Not set'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Phone</span>
                    <span className="info-value">{user?.phone || 'Not set'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Member Since</span>
                    <span className="info-value">
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Unknown'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="settings-divider" />

              <div className="setting-group">
                <h4>Danger Zone</h4>
                <p className="danger-warning">Once you delete your account, there is no going back. Please be certain.</p>
                <div className="delete-account-form">
                  <div className="form-group">
                    <label className="form-label">Type "DELETE" to confirm</label>
                    <input
                      type="text"
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                      className="form-input"
                      placeholder="DELETE"
                    />
                  </div>
                  <button
                    className="btn-danger"
                    onClick={() => setShowDeleteConfirm(true)}
                    disabled={deletePassword !== 'DELETE'}
                  >
                    <Trash2 size={16} /> Delete My Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </motion.div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDeleteConfirm(false)}
          >
            <motion.div
              className="modal modal-danger"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <AlertCircle size={24} style={{ color: 'var(--color-error)' }} />
                <h3 className="modal-title">Delete Account</h3>
              </div>
              <div className="modal-body">
                <p>This action is irreversible. Your account, order history, saved addresses, wishlist, and all personal data will be permanently deleted.</p>
                <p style={{ fontWeight: 600, color: 'var(--color-error)' }}>Are you absolutely sure you want to proceed?</p>
              </div>
              <div className="modal-footer">
                <button className="btn-secondary" onClick={() => setShowDeleteConfirm(false)}>
                  Cancel
                </button>
                <button className="btn-danger" onClick={handleDeleteAccount}>
                  <Trash2 size={16} /> Yes, Delete My Account
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}