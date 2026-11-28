import { useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80';

const INITIAL_STATE = {
  name: '',
  category: 'Vegetables',
  pricePerKg: '',
  quantity: '',
  unit: 'kg',
  state: '',
  district: '',
  village: '',
  description: '',
  harvestDate: '',
  image: '',
};

function AddProductForm({ editingProduct, farmerName, onSave, onCancel }) {
  const [form, setForm] = useState(INITIAL_STATE);
  const [previewUrl, setPreviewUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (editingProduct) {
      const [village = '', district = '', state = ''] = (
        editingProduct.location || ''
      )
        .split(',')
        .map((s) => s.trim());

      setForm({
        name: editingProduct.name || '',
        category: editingProduct.category || 'Vegetables',
        pricePerKg: editingProduct.pricePerKg || '',
        quantity: editingProduct.quantity || '',
        unit: editingProduct.unit || 'kg',
        state: editingProduct.state || state,
        district: editingProduct.district || district,
        village: editingProduct.village || village,
        description: editingProduct.description || '',
        harvestDate: editingProduct.harvestDate || '',
        image: editingProduct.image || '',
      });
      setPreviewUrl(editingProduct.image || '');
    } else {
      setForm(INITIAL_STATE);
      setPreviewUrl('');
    }
    setErrors({});
    setSuccessMsg('');
  }, [editingProduct]);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Temporary preview using URL.createObjectURL
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    // Persistable data URL for localStorage survival across page reloads
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Product name is required.';
    if (!form.pricePerKg || Number(form.pricePerKg) <= 0) {
      nextErrors.pricePerKg = 'Enter a valid price.';
    }
    if (!form.quantity || Number(form.quantity) <= 0) {
      nextErrors.quantity = 'Enter a valid quantity.';
    }
    if (!form.state.trim()) nextErrors.state = 'State is required.';
    if (!form.district.trim()) nextErrors.district = 'District is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg('');
    if (!validate()) return;

    const locationParts = [form.village, form.district, form.state]
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: form.name.trim(),
      category: form.category,
      pricePerKg: Number(form.pricePerKg),
      quantity: Number(form.quantity),
      unit: form.unit,
      state: form.state.trim(),
      district: form.district.trim(),
      village: form.village.trim(),
      location: locationParts.join(', '),
      description: form.description.trim(),
      harvestDate: form.harvestDate,
      farmerName: farmerName || 'Farmer',
      image: form.image || DEFAULT_IMAGE,
    };

    onSave(payload);
    setSuccessMsg(
      editingProduct
        ? 'Product updated successfully!'
        : 'Product added to your listings!'
    );

    if (!editingProduct) {
      setForm(INITIAL_STATE);
      setPreviewUrl('');
    }
  };

  return (
    <div className="ks-fd-panel">
      <div className="ks-fd-panel__header">
        <div>
          <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
          <p className="ks-fd-muted">
            List your farm produce with transparent pricing and harvest details.
          </p>
        </div>
        {editingProduct && (
          <Button variant="outline" onClick={onCancel}>
            Cancel Edit
          </Button>
        )}
      </div>

      <form className="ks-fd-form" onSubmit={handleSubmit} noValidate>
        {successMsg && (
          <div className="ks-auth-alert ks-auth-alert--success" role="status">
            {successMsg}
          </div>
        )}

        <div className="ks-fd-form-grid">
          <Input
            id="prod-name"
            label="Product Name"
            placeholder="e.g. Fresh Tomatoes"
            value={form.name}
            onChange={handleChange('name')}
            error={errors.name}
          />

          <div className="ks-select-group">
            <label htmlFor="prod-category" className="ks-input-label">
              Category
            </label>
            <select
              id="prod-category"
              className="ks-select-field"
              value={form.category}
              onChange={handleChange('category')}
            >
              <option value="Vegetables">Vegetables</option>
              <option value="Fruits">Fruits</option>
              <option value="Grains">Grains</option>
              <option value="Pulses">Pulses</option>
              <option value="Spices">Spices</option>
              <option value="Dairy Products">Dairy Products</option>
            </select>
          </div>
        </div>

        <div className="ks-fd-form-grid ks-fd-form-grid--3">
          <Input
            id="prod-price"
            label="Price per Unit (₹)"
            type="number"
            placeholder="e.g. 35"
            value={form.pricePerKg}
            onChange={handleChange('pricePerKg')}
            error={errors.pricePerKg}
          />
          <Input
            id="prod-qty"
            label="Available Quantity"
            type="number"
            placeholder="e.g. 200"
            value={form.quantity}
            onChange={handleChange('quantity')}
            error={errors.quantity}
          />
          <div className="ks-select-group">
            <label htmlFor="prod-unit" className="ks-input-label">
              Unit
            </label>
            <select
              id="prod-unit"
              className="ks-select-field"
              value={form.unit}
              onChange={handleChange('unit')}
            >
              <option value="kg">kg</option>
              <option value="quintal">quintal</option>
              <option value="litre">litre</option>
              <option value="dozen">dozen</option>
            </select>
          </div>
        </div>

        <div className="ks-fd-form-grid ks-fd-form-grid--3">
          <Input
            id="prod-state"
            label="State"
            placeholder="e.g. Maharashtra"
            value={form.state}
            onChange={handleChange('state')}
            error={errors.state}
          />
          <Input
            id="prod-district"
            label="District"
            placeholder="e.g. Nashik"
            value={form.district}
            onChange={handleChange('district')}
            error={errors.district}
          />
          <Input
            id="prod-village"
            label="Village"
            placeholder="e.g. Pimpalgaon"
            value={form.village}
            onChange={handleChange('village')}
          />
        </div>

        <div className="ks-fd-form-grid">
          <Input
            id="prod-harvest"
            label="Harvest Date"
            type="date"
            value={form.harvestDate}
            onChange={handleChange('harvestDate')}
          />

          <div className="ks-select-group">
            <label htmlFor="prod-image-upload" className="ks-input-label">
              Product Image
            </label>
            <label htmlFor="prod-image-upload" className="ks-fd-upload-box">
              <Upload size={16} aria-hidden="true" />
              <span>Upload product photo</span>
              <input
                id="prod-image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                hidden
              />
            </label>
          </div>
        </div>

        {previewUrl && (
          <div className="ks-fd-preview">
            <img src={previewUrl} alt="Product preview" />
          </div>
        )}

        <div className="ks-select-group">
          <label htmlFor="prod-desc" className="ks-input-label">
            Description
          </label>
          <textarea
            id="prod-desc"
            rows={3}
            className="ks-fd-textarea"
            placeholder="Describe quality, organic practices, or packaging..."
            value={form.description}
            onChange={handleChange('description')}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button type="submit" variant="primary">
            {editingProduct ? 'Save Changes' : 'Add Product'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default AddProductForm;
