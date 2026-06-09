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

  // NAMANGAN MARKAZI - barcha ma'lumotlar Namanganga o'zgartirildi
  const departments = [
    { name: 'Mijozlar Xizmati', email: 'boburjonmaxmudov5@gmail.com', phone: '+998 90 123 45 67', icon: '👥' },
    { name: 'Savdo Bo\'limi', email: 'boburjonmaxmudov5@gmail.com', phone: '+998 90 234 56 78', icon: '💰' },
    { name: 'Texnik Yordam', email: 'boburjonmaxmudov5@gmail.com', phone: '+998 90 345 67 89', icon: '🔧' },
    { name: 'Hamkorlik', email: 'boburjonmaxmudov5@gmail.com', phone: '+998 90 456 78 90', icon: '🤝' }
  ];

  const faqs = [
    { question: "Namangan AgroMarket qanday ishlaydi?", answer: "Namangan AgroMarket - Namangan shahrining eng yirik agro platformasi. Siz saytimiz orqali mahsulot tanlab, sotib olishingiz mumkin." },
    { question: "Namanganga yetkazib berish qancha vaqt oladi?", answer: "Namangan shahri bo'ylab 24 soat ichida, Namangan viloyatiga 1-2 ish kuni ichida yetkazib beriladi." },
    { question: "To'lov usullari qanday?", answer: "Naqd pul, karta, Payme, Click va boshqa mobil to'lov tizimlari orqali to'lashingiz mumkin." },
    { question: "Namangan mahsulotlarini qanday tan olaman?", answer: "Mahsulotlar ustida '🌾 Namangan' belgisi bo'ladi. Bu mahsulotlar Namangan viloyatida yetishtirilgan." },
    { question: "Chegirmalar qanday olinadi?", answer: "Namangan mahsulotlariga 10% chegirma mavjud. Yangi mijozlar uchun birinchi xaridga 15% chegirma." }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // BACKEND API - ORIGINAL O'ZGARTIRILMAGAN
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const res = await fetch("http://localhost:2004/cont/create", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: `Mavzu: ${formData.subject}\nAloqa usuli: ${formData.contactMethod}\nMuhimlik: ${formData.urgency}\n\nXabar: ${formData.message}`
        })
      });

      if (res.ok) {
        const result = await res.json();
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
      } else {
        const errorText = await res.text();
        try {
          const errorResult = JSON.parse(errorText);
          throw new Error(errorResult.message || "Xabar yuborishda xatolik!");
        } catch {
          throw new Error("Xabar yuborishda xatolik!");
        }
      }
    } catch (error) {
      console.error("Contact error:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const openMap = () => {
    window.open('https://maps.google.com/?q=Namangan+Markaziy+Bozor', '_blank');
  };

  const makeCall = (phoneNumber) => {
    window.open(`tel:${phoneNumber}`);
  };

  const sendEmail = (email) => {
    window.open(`mailto:${email}`);
  };

  return (
    <div className="contact-page-namangan">
      {/* Background Pattern */}
      <div className="contact-bg-pattern"></div>
      
      <div className="contact-container">
        {/* Hero Section - NAMANGAN MARKAZI */}
        <div className="contact-hero-namangan">
          <div className="hero-badge">
            <span className="badge-icon">🌾</span>
            Namangan AgroMarket
          </div>
          <h1>Biz bilan <span className="highlight">Bog'laning</span></h1>
          <p>Savol, taklif yoki hamkorlik uchun bizga murojaat qiling</p>
          <div className="hero-stats-namangan">
            <div className="stat-card-namangan">
              <span className="stat-value">24/7</span>
              <span className="stat-label">Qo'llab-quvvatlash</span>
            </div>
            <div className="stat-card-namangan">
              <span className="stat-value">15 min</span>
              <span className="stat-label">Javob vaqti</span>
            </div>
            <div className="stat-card-namangan">
              <span className="stat-value">98%</span>
              <span className="stat-label">Mijozlar qoniqishi</span>
            </div>
            <div className="stat-card-namangan">
              <span className="stat-value">120+</span>
              <span className="stat-label">Fermerlar</span>
            </div>
          </div>
        </div>

        <div className="contact-main-content">
          {/* Contact Information - NAMANGAN */}
          <div className="contact-info-namangan">
            <div className="info-header">
              <h2>📞 Aloqa Ma'lumotlari</h2>
              <p>Namangan ofisimiz 24/7 ishlaydi</p>
            </div>
            
            <div className="contact-actions-namangan">
              <button className="action-btn-namangan primary" onClick={openMap}>
                🗺️ Xaritada Ko'rsatish
              </button>
              <button className="action-btn-namangan secondary" onClick={() => makeCall('+998901234567')}>
                📞 Qo'ng'iroq Qilish
              </button>
            </div>

            <div className="contact-details-namangan">
              <div className="contact-item-namangan">
                <div className="contact-icon-namangan">📍</div>
                <div className="contact-info-namangan">
                  <h3>Manzil</h3>
                  <p>Namangan shahar, Markaziy Agro Hub</p>
                  <p className="address-detail">Bobur ko'chasi, 123-uy</p>
                  <button className="map-link-namangan" onClick={openMap}>
                    Xaritada ko'rish →
                  </button>
                </div>
              </div>
              
              <div className="contact-item-namangan">
                <div className="contact-icon-namangan">📞</div>
                <div className="contact-info-namangan">
                  <h3>Telefon</h3>
                  <p className="clickable-namangan" onClick={() => makeCall('+998901234567')}>
                    +998 93 008 74 40
                  </p>
                  <p className="clickable-namangan" onClick={() => makeCall('+998712345678')}>
                    +998 93 228 33 63
                  </p>
                  <p className="small-note">Namangan (asosiy ofis)</p>
                </div>
              </div>
              
              <div className="contact-item-namangan">
                <div className="contact-icon-namangan">📧</div>
                <div className="contact-info-namangan">
                  <h3>Email</h3>
                  <p className="clickable-namangan" onClick={() => sendEmail('boburjonmaxmudov5@gmail.com')}>
                    boburjonmaxmudov5@gmail.com
                  </p>
                  <p className="clickable-namangan" onClick={() => sendEmail('info@agromarket.uz')}>
                    info@agromarket.uz
                  </p>
                  <p className="small-note">24/7 javob beramiz</p>
                </div>
              </div>
              
              <div className="contact-item-namangan">
                <div className="contact-icon-namangan">🕒</div>
                <div className="contact-info-namangan">
                  <h3>Ish vaqti</h3>
                  <p><strong>Dushanba - Juma:</strong> 08:00 - 20:00</p>
                  <p><strong>Shanba:</strong> 09:00 - 18:00</p>
                  <p><strong>Yakshanba:</strong> 09:00 - 15:00</p>
                </div>
              </div>
            </div>

            {/* Departments - NAMANGAN */}
            <div className="departments-namangan">
              <h3>👥 Bo'limlar</h3>
              <div className="departments-grid-namangan">
                {departments.map((dept, index) => (
                  <div key={index} className="department-card-namangan">
                    <div className="dept-icon-namangan">{dept.icon}</div>
                    <h4>{dept.name}</h4>
                    <p className="clickable-namangan" onClick={() => sendEmail(dept.email)}>
                      {dept.email}
                    </p>
                    <p className="clickable-namangan" onClick={() => makeCall(dept.phone)}>
                      {dept.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Namangan Badge */}
            <div className="namangan-badge-contact">
              <span>🌾</span>
              <div>
                <strong>Namangan AgroMarket</strong>
                <p>O'zbekistonning global agro markazi</p>
              </div>
            </div>
          </div>

          {/* Contact Form - NAMANGAN */}
          <div className="contact-form-namangan">
            <div className="form-header-namangan">
              <h2>✉️ Xabar Qoldiring</h2>
              <p>Biz sizga 15 daqiqa ichida javob beramiz</p>
            </div>
            
            {submitStatus === 'success' && (
              <div className="success-message-namangan">
                <span className="success-icon">✅</span>
                <div>
                  <strong>Xabaringiz muvaffaqiyatli yuborildi!</strong>
                  <p>Tez orada siz bilan bog'lanamiz.</p>
                </div>
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="error-message-namangan">
                <span className="error-icon">❌</span>
                <div>
                  <strong>Xatolik yuz berdi!</strong>
                  <p>Iltimos, qaytadan urinib ko'ring.</p>
                </div>
              </div>
            )}

            <form className="contact-form-namangan-form" onSubmit={handleSubmit}>
              <div className="form-row-namangan">
                <div className="form-group-namangan">
                  <label>👤 Ismingiz *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="To'liq ismingiz"
                  />
                </div>
                
                <div className="form-group-namangan">
                  <label>📧 Email *</label>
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

              <div className="form-row-namangan">
                <div className="form-group-namangan">
                  <label>📞 Telefon</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+998 93 008 74 40"
                  />
                </div>
                
                <div className="form-group-namangan">
                  <label>📝 Mavzu</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Xabar mavzusi"
                  />
                </div>
              </div>

              <div className="form-group-namangan">
                <label>💬 Aloqa usuli</label>
                <div className="contact-methods-namangan">
                  {contactMethods.map(method => (
                    <label key={method.value} className={`method-option-namangan ${formData.contactMethod === method.value ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method.value}
                        checked={formData.contactMethod === method.value}
                        onChange={handleChange}
                      />
                      <span className="method-icon-namangan">{method.icon}</span>
                      <span className="method-label-namangan">{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group-namangan">
                <label>⚠️ Muhimlik darajasi</label>
                <div className="urgency-levels-namangan">
                  {urgencyLevels.map(level => (
                    <label key={level.value} className={`urgency-option-namangan ${formData.urgency === level.value ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="urgency"
                        value={level.value}
                        checked={formData.urgency === level.value}
                        onChange={handleChange}
                      />
                      <span className="urgency-dot-namangan" style={{backgroundColor: level.color}}></span>
                      <span className="urgency-label-namangan">{level.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="form-group-namangan">
                <label>📝 Xabar *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Xabaringizni batafsil yozing..."
                ></textarea>
                <div className="char-count-namangan">
                  {formData.message.length} / 1000
                </div>
              </div>
              
              <button 
                type="submit" 
                className="submit-btn-namangan"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="loading-spinner-namangan"></span>
                    Yuborilmoqda...
                  </>
                ) : (
                  <>
                    <span>✉️</span>
                    Xabarni Yuborish
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section - NAMANGAN */}
        <div className="faq-section-namangan">
          <div className="faq-header-namangan">
            <h2>❓ Ko'p Beriladigan Savollar</h2>
            <p>Namangan AgroMarket haqida tez-tez so'raladigan savollar</p>
          </div>
          <div className="faq-grid-namangan">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item-namangan">
                <div className="faq-question">
                  <span className="faq-icon">❓</span>
                  <h4>{faq.question}</h4>
                </div>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Support - NAMANGAN */}
        <div className="live-support-namangan">
          <div className="support-card-namangan">
            <div className="support-icon-namangan">💬</div>
            <div className="support-content-namangan">
              <h3>Onlayn Yordam</h3>
              <p>24/7 onlayn chat orqali tez yordam oling</p>
              <div className="support-status-namangan">
                <span className="status-dot-namangan online"></span>
                3 operator online
              </div>
            </div>
            <button className="chat-btn-namangan">
              Chatni Boshlash →
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <div className="contact-footer-namangan">
          <div className="footer-content-namangan">
            <div className="footer-brand-namangan">
              <span>🌾</span>
              <div>
                <strong>AgroMarket Namangan</strong>
                <p>O'zbekistonning global agro markazi</p>
              </div>
            </div>
            <div className="footer-links-namangan">
              <span>📞 +998 90 123 45 67</span>
              <span>✉️ boburjonmaxmudov5@gmail.com</span>
              <span>📍 Namangan, O'zbekiston</span>
            </div>
            <div className="footer-copyright-namangan">
              © 2024 AgroMarket Namangan. Barcha huquqlar himoyalangan.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;