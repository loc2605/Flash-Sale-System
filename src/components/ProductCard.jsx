import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  const isOutOfStock = product.stock <= 0;
  const stockPercentage = Math.min((product.stock / 100) * 100, 100); // Giả định max stock 100

  // Chọn ảnh dựa trên tên sản phẩm
  const getProductImage = (name) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('phone')) return '/images/smartphone.png';
    if (lowerName.includes('headphone')) return '/images/headphones.png';
    if (lowerName.includes('watch')) return '/images/smartwatch.png';
    return '/images/smartphone.png'; // mặc định
  };

  return (
    <div className="product-card">
      <div className="product-img-wrapper">
        <img 
          src={getProductImage(product.name)} 
          alt={product.name} 
          className="product-img"
        />
      </div>
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-price-row">
          <span className="price-currency">₫</span>
          <span className="price-value">{product.price.toLocaleString()}</span>
        </div>
        
        <div className="product-stock-bar">
          <div 
            className="stock-fill" 
            style={{ width: `${stockPercentage}%` }}
          ></div>
          <div className="stock-text">
            {isOutOfStock ? 'Out of stock' : `Selling fast`}
          </div>
        </div>
      </div>
      
      {!isOutOfStock && (
        <button 
          className="add-btn-hover" 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product.id);
          }}
          title="Add to cart"
        >
          +
        </button>
      )}
    </div>
  );
};

export default ProductCard;
