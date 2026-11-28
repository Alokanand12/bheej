import { Bell, Menu, Plus } from 'lucide-react';
import Button from '../ui/Button';

function FarmerHeader({
  farmerName,
  unreadCount = 0,
  onOpenMobileMenu,
  onQuickAddProduct,
  onOpenNotifications,
}) {
  return (
    <header className="ks-fd-header">
      <div className="ks-fd-header__left">
        <button
          type="button"
          className="ks-fd-header__menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div>
          <h1 className="ks-fd-header__title">
            Welcome back, {farmerName || 'Farmer'}!
          </h1>
          <p className="ks-fd-header__subtitle">
            Here&apos;s an overview of your farming business.
          </p>
        </div>
      </div>

      <div className="ks-fd-header__actions">
        <button
          type="button"
          className="ks-fd-header__bell"
          onClick={onOpenNotifications}
          aria-label="View notifications"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="ks-fd-header__bell-dot">{unreadCount}</span>
          )}
        </button>

        <Button variant="primary" onClick={onQuickAddProduct}>
          <Plus size={16} aria-hidden="true" />
          <span>Add Product</span>
        </Button>
      </div>
    </header>
  );
}

export default FarmerHeader;
