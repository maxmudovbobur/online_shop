import React from 'react';
import '../styles/Header.css';

const Header = ({ cartItems, onCartClick, onNavigate, currentPage, user, onAuthClick, onSignOut }) => {
  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Ism va familiyadan bosh harflarini olish
  const getInitials = () => {
    if (!user || !user.name) return "U";
    
    const nameParts = user.name.split(' ');
    if (nameParts.length === 1) {
      return nameParts[0].charAt(0).toUpperCase();
    } else {
      return (nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase();
    }
  };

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
          {/* YANGI: Auth bo'limi */}
          {user ? (
            <div className="user-menu">
              <button 
                className="profile-btn"
                onClick={onAuthClick}
                title={`${user.name}\n${user.email}\n${user.phone || 'Telefon kiritilmagan'}`}
              >
                <span className="profile-avatar">{getInitials()}</span>
                <span className="profile-name">{user.name.split(' ')[0]}</span>
              </button>
            </div>
          ) : (
            <button className="auth-btn" onClick={onAuthClick}>
              Kirish
            </button>
          )}
          
          <button className="cart-btn" onClick={onCartClick}>
            🛒 Savat ({cartItemsCount})
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;