import React from 'react';
import '../styles/Header.css';

const Header = ({ cartItems, onCartClick, onNavigate, currentPage }) => {
  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <div className="logo" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
          <h1>🌾 AgroMarket</h1>
          <p>Tabiiy qishloq mahsulotlari</p>
        </div>
        
        <nav className="nav">
          <button 
            className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            Bosh Sahifa
          </button>
          <button 
            className={`nav-btn ${currentPage === 'services' ? 'active' : ''}`}
            onClick={() => onNavigate('services')}
          >
            Xizmatlar
          </button>
          <button 
            className={`nav-btn ${currentPage === 'team' ? 'active' : ''}`}
            onClick={() => onNavigate('team')}
          >
            Jamoa
          </button>
          <button 
            className={`nav-btn ${currentPage === 'about' ? 'active' : ''}`}
            onClick={() => onNavigate('about')}
          >
            Biz Haqimizda
          </button>
          <button 
            className={`nav-btn ${currentPage === 'contact' ? 'active' : ''}`}
            onClick={() => onNavigate('contact')}
          >
            Bog'lanish
          </button>
        </nav>

        <div className="header-actions">
          <button className="cart-btn" onClick={onCartClick}>
            🛒 Savat ({cartItemsCount})
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;