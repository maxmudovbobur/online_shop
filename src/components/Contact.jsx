import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    contactMethod: 'email',
    urgency: 'normal'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const contactMethods = [
    { value: 'email', label: 'Email', icon: '📧' },
    { value: 'phone', label: 'Telefon', icon: '📞' },
    { value: 'whatsapp', label: 'WhatsApp', icon: '💬' },
    { value: 'telegram', label: 'Telegram', icon: '✈️' }
  ];

  const urgencyLevels = [
    { value: 'low', label: 'Kam ahamiyatli', color: '#28a745' },
    { value: 'normal', label: 'O\'rtacha', color: '#ffc107' },
    { value: 'high', label: 'Muhim', color: '#fd7e14' },
    { value: 'urgent', label: 'Shoshilinch', color: '#dc3545' }
  ];

  const departments = [
    { name: 'Mijozlar Xizmati', email: 'support@agromarket.uz', phone: '+998 90 123 45 67', icon: '👥' },
    { name: 'Savdo Bo\'limi', email: 'sales@agromarket.uz', phone: '+998 90 234 56 78', icon: '💰' },
    { name: 'Texnik Yordam', email: 'tech@agromarket.uz', phone: '+998 90 345 67 89', icon: '🔧' },
    { name: 'Hamkorlik', email: 'partnership@agromarket.uz', phone: '+998 90 456 78 90', icon: '🤝' }
  ];

  const faqs = [
    {
      question: "Qanday qilib buyurtma berish mumkin?",
      answer: "Saytimiz orqali mahsulot tanlang, savatga qo'shing va to'lov qiling."
    },
    {
      question: "Yetkazib berish qancha vaqt oladi?",
      answer: "Toshkent bo'ylab 24 soat, viloyatlarga 2-3 ish kuni ichida."
    },
    {
      question: "To'lov usullari qanday?",
      answer: "Naqd pul, karta, Payme, Click va boshqa mobil to'lov tizimlari."
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ 
        name: '', 
        email: '', 
        phone: '', 
        subject: '', 
        message: '',
        contactMethod: 'email',
        urgency: 'normal'
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const openMap = () => {
    // Google Maps link
    window.open('https://maps.google.com/?q=Toshkent+Yunusobod', '_blank');
  };

  const makeCall = (phoneNumber) => {
    window.open(`tel:${phoneNumber}`);
  };

  const sendEmail = (email) => {
    window.open(`mailto:${email}`);
  };

  return (
    <div className="contact-page">
      <div className="container">
        {/* Hero Section */}
        <div className="contact-hero">
          <h1>Biz bilan Bog'laning</h1>
          <p>Har qanday savol yoki taklifingiz bo'lsa, bizga murojaat qiling</p>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Qo'llab-quvvatlash</div>
            </div>
            <div className="stat">
              <div className="stat-number">15 min</div>
              <div className="stat-label">O'rtacha javob vaqti</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Mijozlar qoniqishi</div>
            </div>
          </div>
        </div>

        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info-section">
            <h2>📞 Aloqa Ma'lumotlari</h2>
            
            <div className="contact-actions">
              <button className="action-btn primary" onClick={openMap}>
                🗺️ Xaritada Ko'rsatish
              </button>
              <button className="action-btn secondary" onClick={() => makeCall('+998901234567')}>
                📞 Qo'ng'iroq Qilish
              </button>
            </div>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h3>Manzil</h3>
                  <p>Toshkent shahar, Yunusobod tumani</p>
                  <button className="map-link" onClick={openMap}>
                    Xaritada ko'rish →
                  </button>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <h3>Telefon</h3>
                  <p 
                    className="clickable" 
                    onClick={() => makeCall('+998901234567')}
                  >
                    +998 90 123 45 67
                  </p>
                  <p 
                    className="clickable" 
                    onClick={() => makeCall('+998712345678')}
                  >
                    +998 71 234 56 78
                  </p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div>
                  <h3>Email</h3>
                  <p 
                    className="clickable" 
                    onClick={() => sendEmail('info@agromarket.uz')}
                  >
                    info@agromarket.uz
                  </p>
                  <p 
                    className="clickable" 
                    onClick={() => sendEmail('support@agromarket.uz')}
                  >
                    support@agromarket.uz
                  </p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">🕒</div>
                <div>
                  <h3>Ish vaqti</h3>
                  <p><strong>Dushanba - Juma:</strong> 08:00 - 20:00</p>
                  <p><strong>Shanba - Yakshanba:</strong> 09:00 - 18:00</p>
                </div>
              </div>
            </div>

            {/* Departments */}
            <div className="departments-section">
              <h3>👥 Bo'limlar</h3>
              <div className="departments-grid">
                {departments.map((dept, index) => (
                  <div key={index} className="department-card">
                    <div className="dept-icon">{dept.icon}</div>
                    <h4>{dept.name}</h4>
                    <p 
                      className="clickable" 
                      onClick={() => sendEmail(dept.email)}
                    >
                      {dept.email}
                    </p>
                    <p 
                      className="clickable" 
                      onClick={() => makeCall(dept.phone)}
                    >
                      {dept.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <h2>✉️ Xabar Qoldiring</h2>
            
            {submitStatus === 'success' && (
              <div className="success-message">
                ✅ Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="error-message">
                ❌ Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Ismingiz *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="To'liq ismingiz"
                  />
                </div>
                
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Telefon</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+998 XX XXX XX XX"
                  />
                </div>
                
                <div className="form-group">
                  <label>Mavzu</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Xabar mavzusi"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Aloqa usuli</label>
                <div className="contact-methods">
                  {contactMethods.map(method => (
                    <label key={method.value} className="method-option">
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method.value}
                        checked={formData.contactMethod === method.value}
                        onChange={handleChange}
                      />
                      <span className="method-icon">{method.icon}</span>
                      <span className="method-label">{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Muhimlik darajasi</label>
                <div className="urgency-levels">
                  {urgencyLevels.map(level => (
                    <label key={level.value} className="urgency-option">
                      <input
                        type="radio"
                        name="urgency"
                        value={level.value}
                        checked={formData.urgency === level.value}
                        onChange={handleChange}
                      />
                      <span 
                        className="urgency-dot" 
                        style={{backgroundColor: level.color}}
                      ></span>
                      <span className="urgency-label">{level.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label>Xabar *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Xabaringizni batafsil yozing..."
                ></textarea>
                <div className="char-count">
                  {formData.message.length}/1000
                </div>
              </div>
              
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner"></div>
                    Yuborilmoqda...
                  </>
                ) : (
                  'Xabarni Yuborish'
                )}
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2>❓ Ko'p Beriladigan Savollar</h2>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <h4>{faq.question}</h4>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Support */}
        <div className="live-support-section">
          <div className="support-card">
            <div className="support-icon">💬</div>
            <div className="support-content">
              <h3>Onlayn Yordam</h3>
              <p>24/7 onlayn chat orqali tez yordam oling</p>
              <div className="support-status">
                <span className="status-dot online"></span>
                Operatorlar mavjud
              </div>
            </div>
            <button className="chat-btn">
              Chatni Boshlash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;