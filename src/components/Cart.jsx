import React, { useState } from 'react';
import '../styles/Cart.css';

const Cart = ({ isOpen, cartItems, onClose, onUpdateQuantity, onRemoveItem }) => {
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart', 'delivery', 'payment', 'confirmation'
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const deliveryFee = totalPrice > 50 ? 0 : 5.99;
  const tax = totalPrice * 0.12;
  const finalTotal = totalPrice + deliveryFee + tax;

  const handleInputChange = (e) => {
    setDeliveryInfo({
      ...deliveryInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckout = () => {
    if (checkoutStep === 'cart') {
      setCheckoutStep('delivery');
    } else if (checkoutStep === 'delivery') {
      setCheckoutStep('payment');
    } else if (checkoutStep === 'payment') {
      // Simulate order processing
      setTimeout(() => {
        setOrderPlaced(true);
        setCheckoutStep('confirmation');
      }, 2000);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setCheckoutStep('cart');
      setOrderPlaced(false);
      setDeliveryInfo({ name: '', phone: '', address: '', city: '', notes: '' });
      setPaymentMethod('cash');
    }, 300);
  };

  const proceedToCheckout = () => {
    if (cartItems.length === 0) return;
    setCheckoutStep('delivery');
  };

  const continueShopping = () => {
    onClose();
  };

  const placeNewOrder = () => {
    setCheckoutStep('cart');
    setOrderPlaced(false);
    // Clear cart logic would go here
  };

  if (!isOpen) return null;

  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        {/* Header */}
        <div className="cart-header">
          <div className="cart-steps">
            <div className={`step ${checkoutStep === 'cart' ? 'active' : ''} ${checkoutStep !== 'cart' ? 'completed' : ''}`}>
              <span className="step-number">1</span>
              <span className="step-label">Savat</span>
            </div>
            <div className={`step ${checkoutStep === 'delivery' ? 'active' : ''} ${checkoutStep === 'payment' || checkoutStep === 'confirmation' ? 'completed' : ''}`}>
              <span className="step-number">2</span>
              <span className="step-label">Yetkazish</span>
            </div>
            <div className={`step ${checkoutStep === 'payment' ? 'active' : ''} ${checkoutStep === 'confirmation' ? 'completed' : ''}`}>
              <span className="step-number">3</span>
              <span className="step-label">To'lov</span>
            </div>
            <div className={`step ${checkoutStep === 'confirmation' ? 'active' : ''}`}>
              <span className="step-number">4</span>
              <span className="step-label">Tasdiq</span>
            </div>
          </div>
          <button className="close-btn" onClick={handleClose}>×</button>
        </div>

        <div className="cart-content">
          {/* Cart Items View */}
          {checkoutStep === 'cart' && (
            <>
              <div className="cart-items-section">
                <h3>Savatdagi Mahsulotlar ({cartItems.length})</h3>
                <div className="cart-items">
                  {cartItems.length === 0 ? (
                    <div className="empty-cart">
                      <div className="empty-icon">🛒</div>
                      <p>Savat bo'sh</p>
                      <p>Mahsulot qo'shish uchun bosh sahifaga qayting</p>
                      <button className="continue-shopping-btn" onClick={continueShopping}>
                        Xaridni Davom Ettirish
                      </button>
                    </div>
                  ) : (
                    cartItems.map(item => (
                      <div key={item.id} className="cart-item">
                        <div className="item-image">
                          <img src={item.image} alt={item.name} />
                          <span className="item-category">{item.category}</span>
                        </div>
                        <div className="item-details">
                          <h4>{item.name}</h4>
                          <p className="item-unit">${item.price} / {item.unit}</p>
                          <div className="item-actions">
                            <button 
                              className="wishlist-btn"
                              title="Istaklar ro'yxatiga qo'shish"
                            >
                              ♡
                            </button>
                            <button 
                              className="save-later-btn"
                              title="Keyin sotib olish"
                            >
                              💾
                            </button>
                          </div>
                        </div>
                        <div className="quantity-section">
                          <div className="quantity-controls">
                            <button 
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              −
                            </button>
                            <span className="quantity">{item.quantity}</span>
                            <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
                              +
                            </button>
                          </div>
                          <div className="item-price-info">
                            <div className="item-total">${(item.price * item.quantity).toFixed(2)}</div>
                            <div className="item-savings">
                              {item.quantity > 1 && (
                                <span>Siz ${((item.price * item.quantity) - item.price).toFixed(2)} tejadingiz!</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <button 
                          className="remove-btn"
                          onClick={() => onRemoveItem(item.id)}
                          title="O'chirish"
                        >
                          🗑️
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {cartItems.length > 0 && (
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Mahsulotlar narxi:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Yetkazib berish:</span>
                    <span className={deliveryFee === 0 ? 'free' : ''}>
                      {deliveryFee === 0 ? 'Bepul' : `$${deliveryFee}`}
                    </span>
                  </div>
                  <div className="summary-row">
                    <span>Solig (12%):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Umumiy summa:</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                  {deliveryFee === 0 ? (
                    <div className="free-shipping-banner">
                      🎉 Siz bepul yetkazib berishdan foydalanyapsiz!
                    </div>
                  ) : (
                    <div className="shipping-notice">
                      Yana ${(50 - totalPrice).toFixed(2)} qo'shing va bepul yetkazib berishdan foydalaning!
                    </div>
                  )}
                  
                  <button className="checkout-btn" onClick={proceedToCheckout}>
                    Buyurtma Berish - ${finalTotal.toFixed(2)}
                  </button>
                  
                  <button className="continue-shopping-btn" onClick={continueShopping}>
                    Xaridni Davom Ettirish
                  </button>
                </div>
              )}
            </>
          )}

          {/* Delivery Information */}
          {checkoutStep === 'delivery' && (
            <div className="delivery-section">
              <h3>Yetkazib Berish Ma'lumotlari</h3>
              <form className="delivery-form">
                <div className="form-group">
                  <label>Ism Familya *</label>
                  <input
                    type="text"
                    name="name"
                    value={deliveryInfo.name}
                    onChange={handleInputChange}
                    required
                    placeholder="To'liq ismingizni kiriting"
                  />
                </div>
                
                <div className="form-group">
                  <label>Telefon Raqam *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={deliveryInfo.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="+998 XX XXX XX XX"
                  />
                </div>
                
                <div className="form-group">
                  <label>Manzil *</label>
                  <input
                    type="text"
                    name="address"
                    value={deliveryInfo.address}
                    onChange={handleInputChange}
                    required
                    placeholder="To'liq manzilingiz"
                  />
                </div>
                
                <div className="form-group">
                  <label>Shahar *</label>
                  <select 
                    name="city" 
                    value={deliveryInfo.city}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Shaharni tanlang</option>
                    <option value="tashkent">Toshkent</option>
                    <option value="samarkand">Samarqand</option>
                    <option value="bukhara">Buxoro</option>
                    <option value="andijan">Andijon</option>
                    <option value="namangan">Namangan</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Qo'shimcha izoh (ixtiyoriy)</label>
                  <textarea
                    name="notes"
                    value={deliveryInfo.notes}
                    onChange={handleInputChange}
                    placeholder="Yetkazib berish bo'yicha qo'shimcha ko'rsatmalar..."
                    rows="3"
                  ></textarea>
                </div>

                <div className="delivery-options">
                  <h4>Yetkazib Berish Usuli</h4>
                  <label className="delivery-option">
                    <input type="radio" name="delivery" defaultChecked />
                    <span className="option-content">
                      <span className="option-title">Standart Yetkazish</span>
                      <span className="option-desc">1-3 ish kuni • {deliveryFee === 0 ? 'Bepul' : `$${deliveryFee}`}</span>
                    </span>
                  </label>
                  <label className="delivery-option">
                    <input type="radio" name="delivery" />
                    <span className="option-content">
                      <span className="option-title">Tez Yetkazish</span>
                      <span className="option-desc">24 soat • $9.99</span>
                    </span>
                  </label>
                </div>
              </form>

              <div className="checkout-actions">
                <button className="back-btn" onClick={() => setCheckoutStep('cart')}>
                  ← Ortga
                </button>
                <button 
                  className="checkout-btn" 
                  onClick={handleCheckout}
                  disabled={!deliveryInfo.name || !deliveryInfo.phone || !deliveryInfo.address || !deliveryInfo.city}
                >
                  To'lovga O'tish →
                </button>
              </div>
            </div>
          )}

          {/* Payment Method */}
          {checkoutStep === 'payment' && (
            <div className="payment-section">
              <h3>To'lov Usulini Tanlang</h3>
              
              <div className="order-summary">
                <h4>Buyurtma Xulosasi</h4>
                <div className="order-items-preview">
                  {cartItems.slice(0, 3).map(item => (
                    <div key={item.id} className="order-preview-item">
                      <span>{item.name} × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  {cartItems.length > 3 && (
                    <div className="more-items">va yana {cartItems.length - 3} ta mahsulot</div>
                  )}
                </div>
                <div className="order-total">
                  <strong>Jami: ${finalTotal.toFixed(2)}</strong>
                </div>
              </div>

              <div className="payment-options">
                <label className="payment-option">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cash" 
                    checked={paymentMethod === 'cash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="option-content">
                    <span className="option-icon">💰</span>
                    <span className="option-details">
                      <span className="option-title">Yetkazib berishda naqd pul</span>
                      <span className="option-desc">Mahsulotni olganingizda to'lang</span>
                    </span>
                  </span>
                </label>

                <label className="payment-option">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="card" 
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="option-content">
                    <span className="option-icon">💳</span>
                    <span className="option-details">
                      <span className="option-title">Kredit karta</span>
                      <span className="option-desc">Xavfsiz onlayn to'lov</span>
                    </span>
                  </span>
                </label>

                <label className="payment-option">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="payme" 
                    checked={paymentMethod === 'payme'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="option-content">
                    <span className="option-icon">📱</span>
                    <span className="option-details">
                      <span className="option-title">Payme</span>
                      <span className="option-desc">Mobil to'lov tizimi</span>
                    </span>
                  </span>
                </label>

                <label className="payment-option">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="click" 
                    checked={paymentMethod === 'click'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="option-content">
                    <span className="option-icon">⚡</span>
                    <span className="option-details">
                      <span className="option-title">Click</span>
                      <span className="option-desc">Tez to'lov tizimi</span>
                    </span>
                  </span>
                </label>
              </div>

              <div className="security-notice">
                <div className="security-icon">🔒</div>
                <div className="security-text">
                  <strong>Xavfsiz to'lov</strong>
                  <span>Barcha ma'lumotlaringiz shifrlangan va himoyalangan</span>
                </div>
              </div>

              <div className="checkout-actions">
                <button className="back-btn" onClick={() => setCheckoutStep('delivery')}>
                  ← Ortga
                </button>
                <button className="checkout-btn" onClick={handleCheckout}>
                  {paymentMethod === 'cash' ? 'Buyurtmani Tasdiqlash' : 'To\'lovni Amalga Oshirish'}
                </button>
              </div>
            </div>
          )}

          {/* Order Confirmation */}
          {checkoutStep === 'confirmation' && (
            <div className="confirmation-section">
              {orderPlaced ? (
                <>
                  <div className="success-animation">✅</div>
                  <h3>Buyurtma Muvaffaqiyatli Qabul Qilindi!</h3>
                  <div className="order-details">
                    <div className="detail-item">
                      <span>Buyurtma raqami:</span>
                      <strong>#AG{Date.now().toString().slice(-6)}</strong>
                    </div>
                    <div className="detail-item">
                      <span>Umumiy summa:</span>
                      <strong>${finalTotal.toFixed(2)}</strong>
                    </div>
                    <div className="detail-item">
                      <span>Yetkazib berish:</span>
                      <strong>{deliveryInfo.address}, {deliveryInfo.city}</strong>
                    </div>
                    <div className="detail-item">
                      <span>Taxminiy yetkazish:</span>
                      <strong>1-3 ish kuni</strong>
                    </div>
                  </div>
                  
                  <div className="confirmation-actions">
                    <button className="primary-btn" onClick={placeNewOrder}>
                      Yangi Buyurtma Berish
                    </button>
                    <button className="secondary-btn" onClick={handleClose}>
                      Asosiy Sahifaga Qaytish
                    </button>
                  </div>
                  
                  <div className="support-notice">
                    <p>📞 Savollaringiz bo'lsa, bizga qo'ng'iroq qiling: +998 90 123 45 67</p>
                  </div>
                </>
              ) : (
                <div className="processing-order">
                  <div className="loading-spinner"></div>
                  <h3>Buyurtma Qayta Ishlanmoqda...</h3>
                  <p>Iltimos, kuting</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Security Badges */}
        {checkoutStep !== 'confirmation' && cartItems.length > 0 && (
          <div className="security-badges">
            <div className="badge">🔒 Xavfsiz</div>
            <div className="badge">🚚 Tez Yetkazish</div>
            <div className="badge">↩️ Qaytarish Kafolati</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;