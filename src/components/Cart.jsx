import React, { useState, useEffect, useCallback, useMemo } from 'react';
import '../styles/Cart.css';

const Cart = ({ isOpen = false, cartItems = [], onClose = () => {}, onUpdateQuantity = () => {}, onRemoveItem = () => {} }) => {
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'namangan',
    notes: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [namanganDiscount, setNamanganDiscount] = useState(0);
  const [particlesList, setParticlesList] = useState([]);
  const [deliveryType, setDeliveryType] = useState('standard');

  // Namangan algoritmi - mahalliy mahsulotlarga chegirma
  useEffect(() => {
    if (isOpen) {
      setAnimateIn(true);
      // Namangan viloyati mahsulotlariga 10% chegirma hisoblash
      const namanganProducts = cartItems.filter(item => 
        item && (item.origin === 'Namangan' || item.category === 'Namangan mahsuloti')
      );
      const discount = namanganProducts.reduce((total, item) => total + ((item.price || 0) * (item.quantity || 0) * 0.1), 0);
      setNamanganDiscount(discount);
    }
  }, [isOpen, cartItems]);

  // Zarralar yaratish (xatoliksiz)
  useEffect(() => {
    const particleIcons = ['🌾', '🍎', '🍅', '🥬', '🌽', '🍇', '🍊', '🥕'];
    const newParticles = [];
    for (let i = 0; i < 24; i++) {
      newParticles.push({
        id: i,
        icon: particleIcons[i % particleIcons.length],
        left: Math.floor(Math.random() * 100),
        delay: Math.random() * 5,
        duration: 6 + Math.random() * 8,
        size: 16 + Math.floor(Math.random() * 20)
      });
    }
    setParticlesList(newParticles);
  }, []);

  // Hisob-kitoblar (xatoliksiz)
  const totalPrice = useMemo(() => {
    return cartItems.reduce((total, item) => total + ((item?.price || 0) * (item?.quantity || 0)), 0);
  }, [cartItems]);

  const deliveryFee = useMemo(() => {
    if (deliveryType === 'express') return 9.99;
    return totalPrice > 50 ? 0 : 5.99;
  }, [totalPrice, deliveryType]);

  const tax = totalPrice * 0.12;
  const finalTotal = totalPrice + deliveryFee + tax - namanganDiscount;

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setDeliveryInfo(prev => ({ ...prev, [name]: value }));
  }, []);

  // Backend API (ORIGINAL - O'ZGARTIRILMAGAN)
  const createOrder = useCallback(async (orderData) => {
    try {
      const response = await fetch('http://localhost:2004/order/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server xatosi: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API xatosi:', error);
      throw error;
    }
  }, []);

  const handleCheckout = useCallback(async () => {
    if (checkoutStep === 'cart') {
      if (cartItems.length === 0) return;
      setCheckoutStep('delivery');
    } else if (checkoutStep === 'delivery') {
      if (!deliveryInfo.name || !deliveryInfo.phone || !deliveryInfo.address) {
        alert("Iltimos, barcha majburiy maydonlarni to'ldiring!");
        return;
      }
      setCheckoutStep('payment');
    } else if (checkoutStep === 'payment') {
      setIsLoading(true);
      try {
        const orderData = {
          customerName: deliveryInfo.name,
          customerPhone: deliveryInfo.phone,
          customerAddress: `${deliveryInfo.address}, ${deliveryInfo.city}`,
          items: cartItems.map(item => `${item?.name || 'Mahsulot'} (${item?.quantity || 0} x $${item?.price || 0})`).join(', '),
          total: finalTotal.toFixed(2),
          paymentMethod: paymentMethod
        };
        await createOrder(orderData);
        setOrderPlaced(true);
        setCheckoutStep('confirmation');
      } catch (error) {
        alert('Buyurtma yuborishda xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
      } finally {
        setIsLoading(false);
      }
    }
  }, [checkoutStep, cartItems, deliveryInfo, paymentMethod, finalTotal, createOrder]);

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      setCheckoutStep('cart');
      setOrderPlaced(false);
      setDeliveryInfo({ name: '', phone: '', address: '', city: 'namangan', notes: '' });
      setPaymentMethod('cash');
      setIsLoading(false);
      setNamanganDiscount(0);
      setDeliveryType('standard');
    }, 300);
  }, [onClose]);

  const proceedToCheckout = useCallback(() => {
    if (cartItems.length === 0) return;
    setCheckoutStep('delivery');
  }, [cartItems.length]);

  const continueShopping = useCallback(() => onClose(), [onClose]);
  const placeNewOrder = useCallback(() => {
    setCheckoutStep('cart');
    setOrderPlaced(false);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="namangan-cart-overlay">
      {/* GLOBAL NAMANGAN FON ANIMATSIYASI */}
      <div className="global-cart-bg">
        <div className="global-particles-container">
          {particlesList.map((particle) => (
            <div
              key={particle.id}
              className="global-particle"
              style={{
                left: `${particle.left}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
                fontSize: `${particle.size}px`
              }}
            >
              {particle.icon}
            </div>
          ))}
        </div>
        <div className="global-waves-container">
          <div className="global-wave global-wave-1"></div>
          <div className="global-wave global-wave-2"></div>
          <div className="global-wave global-wave-3"></div>
        </div>
        <div className="global-sun-glow"></div>
        <div className="global-mountains"></div>
      </div>

      <div className={`namangan-cart-modal ${animateIn ? 'animate-in' : ''}`}>
        {/* GLOBAL HEADER */}
        <div className="global-cart-header">
          <div className="global-brand">
            <div className="brand-logo-animation">
              <span className="brand-logo-icon">🌾</span>
            </div>
            <div className="brand-text-container">
              <span className="brand-main">AGROMARKET</span>
              <span className="brand-sub">NAMANGAN</span>
            </div>
            <div className="brand-badge">
              <span>🏔️ GLOBAL AGRO HUB</span>
            </div>
          </div>
          
          <div className="global-steps">
            <div className={`step-item ${checkoutStep === 'cart' ? 'active' : ''} ${checkoutStep !== 'cart' ? 'completed' : ''}`}>
              <div className="step-circle">1</div>
              <span className="step-text">SAVAT</span>
            </div>
            <div className="step-line"></div>
            <div className={`step-item ${checkoutStep === 'delivery' ? 'active' : ''} ${checkoutStep === 'payment' || checkoutStep === 'confirmation' ? 'completed' : ''}`}>
              <div className="step-circle">2</div>
              <span className="step-text">YETKAZISH</span>
            </div>
            <div className="step-line"></div>
            <div className={`step-item ${checkoutStep === 'payment' ? 'active' : ''} ${checkoutStep === 'confirmation' ? 'completed' : ''}`}>
              <div className="step-circle">3</div>
              <span className="step-text">TO'LOV</span>
            </div>
            <div className="step-line"></div>
            <div className={`step-item ${checkoutStep === 'confirmation' ? 'active' : ''}`}>
              <div className="step-circle">4</div>
              <span className="step-text">TASDIQ</span>
            </div>
          </div>
          
          <button className="global-close-btn" onClick={handleClose}>
            <span>✕</span>
          </button>
        </div>

        <div className="global-cart-content">
          {/* CART STEP - GLOBAL VERSION */}
          {checkoutStep === 'cart' && (
            <div className="global-cart-layout">
              <div className="global-items-section">
                <div className="section-header">
                  <h2>
                    <span className="header-icon">🛒</span>
                    SAVATDAGI MAHSULOTLAR
                    <span className="item-badge">{cartItems.length}</span>
                  </h2>
                  {namanganDiscount > 0 && (
                    <div className="global-discount-banner">
                      <span className="banner-icon">🌾</span>
                      <span>NAMANGAN MAHSULOTLARIGA -10% CHEGIRMA!</span>
                      <span className="banner-discount">-${namanganDiscount.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                {cartItems.length === 0 ? (
                  <div className="global-empty-state">
                    <div className="empty-animation-container">
                      <div className="empty-cart-icon">🛒</div>
                      <div className="empty-cart-ring"></div>
                    </div>
                    <h3>Savat bo'sh</h3>
                    <p>Namangan AgroMarketdan mahsulotlar qo'shing</p>
                    <button className="global-primary-btn large" onClick={continueShopping}>
                      <span>🌾</span> XARIDNI DAVOM ETTIRISH
                    </button>
                  </div>
                ) : (
                  <div className="global-items-list">
                    {cartItems.map((item, index) => (
                      <div key={item?.id || index} className="global-cart-item" style={{ animationDelay: `${index * 0.03}s` }}>
                        <div className="item-image-area">
                          <div className="item-image">
                            <img src={item?.image || '/placeholder.jpg'} alt={item?.name || 'Mahsulot'} />
                          </div>
                          {item?.origin === 'Namangan' && (
                            <div className="item-origin-badge">🌾 NAMANGAN</div>
                          )}
                        </div>
                        
                        <div className="item-info-area">
                          <h3 className="item-name">{item?.name || 'Mahsulot'}</h3>
                          <div className="item-meta">
                            <span className="item-price">${item?.price?.toFixed(2) || '0.00'}</span>
                            <span className="item-unit">/{item?.unit || 'kg'}</span>
                          </div>
                          <div className="item-actions-row">
                            <button className="icon-btn wishlist">❤️</button>
                            <button className="icon-btn save">🔖</button>
                          </div>
                        </div>
                        
                        <div className="item-quantity-area">
                          <div className="quantity-selector">
                            <button 
                              className="qty-btn"
                              onClick={() => onUpdateQuantity(item?.id, (item?.quantity || 1) - 1)}
                              disabled={(item?.quantity || 1) <= 1}
                            >
                              −
                            </button>
                            <span className="qty-value">{item?.quantity || 1}</span>
                            <button 
                              className="qty-btn"
                              onClick={() => onUpdateQuantity(item?.id, (item?.quantity || 1) + 1)}
                            >
                              +
                            </button>
                          </div>
                          <div className="item-total-price">
                            ${((item?.price || 0) * (item?.quantity || 1)).toFixed(2)}
                          </div>
                          {(item?.quantity || 1) > 1 && (
                            <div className="item-saving-badge">
                              Tejam: ${((item?.price || 0) * ((item?.quantity || 1) - 1)).toFixed(2)}
                            </div>
                          )}
                        </div>
                        
                        <button 
                          className="remove-item"
                          onClick={() => onRemoveItem(item?.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="global-summary-section">
                  <div className="summary-card-global">
                    <h3>BUYURTMA XULOSASI</h3>
                    
                    <div className="summary-row-global">
                      <span>Mahsulotlar narxi:</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    
                    {namanganDiscount > 0 && (
                      <div className="summary-row-global discount">
                        <span>🌾 Namangan chegirmasi:</span>
                        <span>-${namanganDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    
                    <div className="summary-row-global">
                      <span>Yetkazib berish:</span>
                      <span className={deliveryFee === 0 ? 'free-text' : ''}>
                        {deliveryFee === 0 ? 'BEPUL' : `$${deliveryFee.toFixed(2)}`}
                      </span>
                    </div>
                    
                    <div className="summary-row-global">
                      <span>Solig (12%):</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    
                    <div className="summary-row-global total">
                      <span>JAMI TO'LOV:</span>
                      <span>${finalTotal.toFixed(2)}</span>
                    </div>
                    
                    {deliveryFee === 0 ? (
                      <div className="free-shipping-global">
                        🎉 BEPUL YETKAZIB BERISH
                      </div>
                    ) : (
                      <div className="shipping-progress-global">
                        <div className="progress-track">
                          <div className="progress-fill-global" style={{ width: `${Math.min((totalPrice / 50) * 100, 100)}%` }}></div>
                        </div>
                        <p>Yana ${(50 - totalPrice).toFixed(2)} qo'shing va <strong>BEPUL YETKAZISH</strong> dan foydalaning!</p>
                      </div>
                    )}
                    
                    <button className="global-checkout-btn" onClick={proceedToCheckout}>
                      <span>✅</span> BUYURTMA BERISH - ${finalTotal.toFixed(2)}
                    </button>
                    
                    <button className="global-secondary-btn" onClick={continueShopping}>
                      XARIDNI DAVOM ETTIRISH
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* DELIVERY STEP - GLOBAL VERSION */}
          {checkoutStep === 'delivery' && (
            <div className="global-delivery-section">
              <div className="delivery-header-global">
                <h2>🚚 YETKAZIB BERISH MA'LUMOTLARI</h2>
                <p className="global-note">📍 NAMANGAN VILOYATI BO'YLAB BEPUL YETKAZIB BERISH</p>
              </div>
              
              <div className="global-delivery-form">
                <div className="form-row-global">
                  <div className="input-group-global">
                    <label>👤 ISM FAMILYA *</label>
                    <input
                      type="text"
                      name="name"
                      value={deliveryInfo.name}
                      onChange={handleInputChange}
                      placeholder="To'liq ismingiz"
                    />
                    <div className="input-line"></div>
                  </div>
                  
                  <div className="input-group-global">
                    <label>📞 TELEFON *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={deliveryInfo.phone}
                      onChange={handleInputChange}
                      placeholder="+998 __ ___ __ __"
                    />
                    <div className="input-line"></div>
                  </div>
                </div>
                
                <div className="form-row-global">
                  <div className="input-group-global">
                    <label>🏠 MANZIL *</label>
                    <input
                      type="text"
                      name="address"
                      value={deliveryInfo.address}
                      onChange={handleInputChange}
                      placeholder="Ko'cha, uy, kvartira"
                    />
                    <div className="input-line"></div>
                  </div>
                  
                  <div className="input-group-global">
                    <label>🏙️ SHAHAR *</label>
                    <select name="city" value={deliveryInfo.city} onChange={handleInputChange}>
                      <option value="namangan">🌾 NAMANGAN</option>
                      <option value="chust">CHUST</option>
                      <option value="pop">POP</option>
                      <option value="turakurgan">TO'RAQO'RG'ON</option>
                      <option value="kosonsoy">KOSONSOY</option>
                      <option value="mingbulak">MINGBULOQ</option>
                      <option value="tashkent">TOSHKENT</option>
                      <option value="samarkand">SAMARQAND</option>
                    </select>
                    <div className="input-line"></div>
                  </div>
                </div>
                
                <div className="input-group-global full">
                  <label>📝 QO'SHIMCHA IZOH</label>
                  <textarea
                    name="notes"
                    value={deliveryInfo.notes}
                    onChange={handleInputChange}
                    placeholder="Yetkazib berish bo'yicha qo'shimcha ma'lumot..."
                    rows="3"
                  ></textarea>
                  <div className="input-line"></div>
                </div>

                <div className="delivery-options-global">
                  <h4>YETKAZIB BERISH USULI</h4>
                  <div className="options-grid">
                    <label className={`delivery-option-card ${deliveryType === 'standard' ? 'selected' : ''}`}>
                      <input type="radio" name="deliveryType" value="standard" checked={deliveryType === 'standard'} onChange={() => setDeliveryType('standard')} />
                      <span className="option-icon">🚚</span>
                      <div className="option-info">
                        <span className="option-title">STANDART</span>
                        <span className="option-desc">1-3 ish kuni</span>
                      </div>
                      <span className="option-price">{deliveryFee === 0 ? 'BEPUL' : `$${deliveryFee}`}</span>
                    </label>
                    <label className={`delivery-option-card ${deliveryType === 'express' ? 'selected' : ''}`}>
                      <input type="radio" name="deliveryType" value="express" checked={deliveryType === 'express'} onChange={() => setDeliveryType('express')} />
                      <span className="option-icon">⚡</span>
                      <div className="option-info">
                        <span className="option-title">EXPRESS</span>
                        <span className="option-desc">24 soat</span>
                      </div>
                      <span className="option-price">$9.99</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="navigation-buttons">
                <button className="nav-back" onClick={() => setCheckoutStep('cart')}>
                  ← ORTGA
                </button>
                <button 
                  className="nav-next" 
                  onClick={handleCheckout}
                  disabled={!deliveryInfo.name || !deliveryInfo.phone || !deliveryInfo.address}
                >
                  TO'LOVGA O'TISH →
                </button>
              </div>
            </div>
          )}

          {/* PAYMENT STEP - GLOBAL VERSION */}
          {checkoutStep === 'payment' && (
            <div className="global-payment-section">
              <h2>💳 TO'LOV USULINI TANLANG</h2>
              
              <div className="payment-order-summary">
                <h4>BUYURTMA XULOSASI</h4>
                <div className="summary-items">
                  {cartItems.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="summary-item-row">
                      <span>{item?.name} × {item?.quantity}</span>
                      <span>${((item?.price || 0) * (item?.quantity || 1)).toFixed(2)}</span>
                    </div>
                  ))}
                  {cartItems.length > 4 && (
                    <div className="more-items-row">va yana {cartItems.length - 4} ta mahsulot</div>
                  )}
                </div>
                <div className="summary-total-row">
                  <span>JAMI:</span>
                  <strong>${finalTotal.toFixed(2)}</strong>
                </div>
              </div>

              <div className="payment-methods-global">
                {['cash', 'card', 'payme', 'click'].map(method => (
                  <label key={method} className={`payment-method-card ${paymentMethod === method ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value={method} 
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="method-icon">
                      {method === 'cash' && '💰'}
                      {method === 'card' && '💳'}
                      {method === 'payme' && '📱'}
                      {method === 'click' && '⚡'}
                    </span>
                    <div className="method-info">
                      <span className="method-title">
                        {method === 'cash' && 'NAQD PUL'}
                        {method === 'card' && 'KREDIT KARTA'}
                        {method === 'payme' && 'PAYME'}
                        {method === 'click' && 'CLICK'}
                      </span>
                      <span className="method-desc">
                        {method === 'cash' && 'Yetkazib berishda to\'lang'}
                        {method === 'card' && 'Visa / Mastercard'}
                        {method === 'payme' && 'Mobil to\'lov'}
                        {method === 'click' && 'Tez to\'lov'}
                      </span>
                    </div>
                    <span className="method-check">✓</span>
                  </label>
                ))}
              </div>

              <div className="security-global">
                <span className="security-lock">🔒</span>
                <div className="security-text-global">
                  <strong>XAVFSIZ TO'LOV</strong>
                  <span>Barcha ma'lumotlaringiz shifrlangan va himoyalangan</span>
                </div>
              </div>

              <div className="navigation-buttons">
                <button className="nav-back" onClick={() => setCheckoutStep('delivery')}>
                  ← ORTGA
                </button>
                <button className="nav-next confirm" onClick={handleCheckout} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <span className="loading-spinner-small"></span>
                      YUBORILMOQDA...
                    </>
                  ) : (
                    'BUYURTMANI TASDIQLASH'
                  )}
                </button>
              </div>
            </div>
          )}

          {/* CONFIRMATION STEP - GLOBAL VERSION */}
          {checkoutStep === 'confirmation' && (
            <div className="global-confirmation-section">
              {orderPlaced ? (
                <div className="confirmation-card-global">
                  <div className="success-animation-global">
                    <div className="success-circle">✅</div>
                    <div className="success-ring"></div>
                  </div>
                  
                  <h2 className="success-title">BUYURTMA QABUL QILINDI!</h2>
                  
                  <div className="order-details-global">
                    <div className="detail-row-global">
                      <span>Buyurtma raqami:</span>
                      <strong>#NM{Date.now().toString().slice(-8)}</strong>
                    </div>
                    <div className="detail-row-global">
                      <span>Umumiy summa:</span>
                      <strong>${finalTotal.toFixed(2)}</strong>
                    </div>
                    <div className="detail-row-global">
                      <span>Yetkazib berish:</span>
                      <span>{deliveryInfo.address}, {deliveryInfo.city?.toUpperCase()}</span>
                    </div>
                    <div className="detail-row-global">
                      <span>Yetkazish vaqti:</span>
                      <strong>{deliveryType === 'express' ? '24 soat' : '1-3 ish kuni'}</strong>
                    </div>
                  </div>
                  
                  <div className="support-global">
                    <p>📞 +998 90 123 45 67</p>
                    <p>📧 boburjonmaxmudov5@gmail.com</p>
                  </div>
                  
                  <div className="confirmation-buttons-global">
                    <button className="primary-btn-global" onClick={placeNewOrder}>
                      🌾 YANGI BUYURTMA
                    </button>
                    <button className="secondary-btn-global" onClick={handleClose}>
                      🏠 ASOSIY SAHIFA
                    </button>
                  </div>
                </div>
              ) : (
                <div className="processing-card-global">
                  <div className="processing-spinner"></div>
                  <h3>BUYURTMA QAYTA ISHLANMOQDA...</h3>
                  <p>Iltimos, kuting</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* GLOBAL FOOTER */}
        <div className="global-cart-footer">
          <div className="footer-left">
            <span>🌾 NAMANGAN AGROMARKET</span>
            <span>|</span>
            <span>🏔️ O'ZBEKISTON AGRO HUB</span>
          </div>
          <div className="footer-right">
            <span>📞 +998 90 123 45 67</span>
            <span>✉️ boburjonmaxmudov5@gmail.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;