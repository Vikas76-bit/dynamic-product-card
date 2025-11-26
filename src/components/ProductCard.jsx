import React from 'react';

const ProductCard = ({ name, price, image, discount }) => {
  return (
    <div className="product-card">
      {discount > 0 && (
        <div className="discount-badge">
          {discount}% OFF
        </div>
      )}
      <div className="image-container">
        <img src={image} alt={name} onError={(e) => e.target.src = 'https://via.placeholder.com/300?text=No+Image'} />
      </div>
      <div className="card-details">
        <h3 className="product-name">{name}</h3>
        <div className="price-container">
          <span className="price">${Number(price).toFixed(2)}</span>
          {discount > 0 && (
            <span className="original-price">
              ${(Number(price) / (1 - Number(discount) / 100)).toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
