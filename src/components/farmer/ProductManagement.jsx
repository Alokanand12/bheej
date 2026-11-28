import { useMemo, useState } from 'react';
import { Edit2, Eye, Search, ToggleLeft, ToggleRight, Trash2, X } from 'lucide-react';
import Button from '../ui/Button';

const CATEGORIES = ['All', 'Vegetables', 'Fruits', 'Grains', 'Pulses', 'Spices', 'Dairy Products'];

function ProductManagement({
  products,
  onEdit,
  onDelete,
  onToggleAvailability,
  onAddNew,
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [viewingProduct, setViewingProduct] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.location && p.location.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [products, search, category]);

  return (
    <div className="ks-fd-panel">
      <div className="ks-fd-panel__header">
        <div>
          <h3>My Products ({filtered.length})</h3>
          <p className="ks-fd-muted">Manage your listed crops and availability.</p>
        </div>
        <Button variant="primary" onClick={onAddNew}>
          + Add Product
        </Button>
      </div>

      <div className="ks-fd-toolbar">
        <div className="ks-fd-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="text"
            placeholder="Search products or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search my products"
          />
        </div>

        <select
          className="ks-fd-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="ks-fd-empty">
          <p>No products found matching your filter.</p>
        </div>
      ) : (
        <div className="ks-fd-table-wrap">
          <table className="ks-fd-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="ks-fd-prod-cell">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="ks-fd-prod-thumb"
                      />
                      <span className="ks-fd-prod-name">{product.name}</span>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td>
                    ₹{product.pricePerKg}/{product.unit || 'kg'}
                  </td>
                  <td>
                    {product.quantity ?? 100} {product.unit || 'kg'}
                  </td>
                  <td>{product.location}</td>
                  <td>
                    <span
                      className={`ks-fd-badge ${
                        product.status === 'Out of Stock'
                          ? 'ks-fd-badge--warn'
                          : 'ks-fd-badge--success'
                      }`}
                    >
                      {product.status || 'Active'}
                    </span>
                  </td>
                  <td>
                    <div className="ks-fd-actions">
                      <button
                        type="button"
                        className="ks-fd-icon-btn"
                        title="View Product"
                        aria-label={`View ${product.name}`}
                        onClick={() => setViewingProduct(product)}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        className="ks-fd-icon-btn"
                        title="Edit Product"
                        aria-label={`Edit ${product.name}`}
                        onClick={() => onEdit(product)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        type="button"
                        className="ks-fd-icon-btn"
                        title="Toggle Availability"
                        aria-label={`Toggle availability for ${product.name}`}
                        onClick={() => onToggleAvailability(product.id)}
                      >
                        {product.status === 'Out of Stock' ? (
                          <ToggleLeft size={18} />
                        ) : (
                          <ToggleRight size={18} />
                        )}
                      </button>
                      <button
                        type="button"
                        className="ks-fd-icon-btn ks-fd-icon-btn--danger"
                        title="Delete Product"
                        aria-label={`Delete ${product.name}`}
                        onClick={() => onDelete(product.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewingProduct && (
        <div className="ks-fd-modal-backdrop" role="dialog" aria-modal="true">
          <div className="ks-fd-modal">
            <div className="ks-fd-modal__header">
              <h3>{viewingProduct.name}</h3>
              <button
                type="button"
                className="ks-fd-icon-btn"
                onClick={() => setViewingProduct(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={viewingProduct.image}
              alt={viewingProduct.name}
              className="ks-fd-modal__img"
            />
            <div className="ks-fd-modal__details">
              <p><strong>Category:</strong> {viewingProduct.category}</p>
              <p><strong>Price:</strong> ₹{viewingProduct.pricePerKg}/{viewingProduct.unit || 'kg'}</p>
              <p><strong>Quantity:</strong> {viewingProduct.quantity ?? 100} {viewingProduct.unit || 'kg'}</p>
              <p><strong>Location:</strong> {viewingProduct.location}</p>
              <p><strong>Status:</strong> {viewingProduct.status || 'Active'}</p>
              {viewingProduct.description && (
                <p><strong>Description:</strong> {viewingProduct.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductManagement;
