import React, { useState } from 'react';
import ProductCard from './components/ProductCard';

function App() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    discount: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Price must be a positive number';
    if (!formData.image.includes('http')) newErrors.image = 'Image must be a valid URL (contain "http")';
    if (formData.discount && (Number(formData.discount) < 0 || Number(formData.discount) > 100)) {
      newErrors.discount = 'Discount must be between 0 and 100';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setProducts([...products, { ...formData, price: Number(formData.price), discount: Number(formData.discount) || 0 }]);
    setFormData({ name: '', price: '', image: '', discount: '' });
  };

  return (
    <div className="app-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <header>
        <h1>Dynamic Product Manager</h1>
        <p>Add and view your products with style</p>
      </header>

      <div className="main-content">
        <div className="form-section glass-panel">
          <h2>Add New Product</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Wireless Headphones"
                className={errors.name ? 'error-input' : ''}
              />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Price ($)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                className={errors.price ? 'error-input' : ''}
              />
              {errors.price && <span className="error-msg">{errors.price}</span>}
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className={errors.image ? 'error-input' : ''}
              />
              {errors.image && <span className="error-msg">{errors.image}</span>}
            </div>

            <div className="form-group">
              <label>Discount (%) <span className="optional">(Optional)</span></label>
              <input
                type="number"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
                placeholder="0-100"
                className={errors.discount ? 'error-input' : ''}
              />
              {errors.discount && <span className="error-msg">{errors.discount}</span>}
            </div>

            <button type="submit" className="submit-btn">
              Add Product
            </button>
          </form>
        </div>

        <div className="products-section">
          <div className="section-header">
            <h2>Product Catalog</h2>
            <span className="count-badge">{products.length} Items</span>
          </div>

          <div className="products-grid">
            {products.length === 0 ? (
              <div className="empty-state glass-panel">
                <p>No products added yet.</p>
                <p className="sub-text">Fill out the form to add your first product.</p>
              </div>
            ) : (
              products.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
