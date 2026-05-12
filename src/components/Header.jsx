import React from 'react';

const Header = ({ userId, onLoadProducts, onCheckout }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="header-brand">
            <h1>FLASH SALE</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div className="user-badge">{userId}</div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn btn-outline" onClick={onLoadProducts}>
                Load Products
              </button>
              <button className="btn btn-primary" onClick={onCheckout}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
