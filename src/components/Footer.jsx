import React, { useState } from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  const quickLinks = [
    { name: 'Bosh Sahifa', path: '/', icon: '🏠' },
    { name: 'Mahsulotlar', path: '/products', icon: '🛒' },
    { name: 'Biz Haqimizda', path: '/about', icon: '👥' },
    { name: 'Xizmatlar', path: '/services', icon: '⚡' },
    { name: 'Jamoa', path: '/team', icon: '💼' },
    { name: 'Bog\'lanish', path: '/contact', icon: '📞' }
  ];

  const services = [
    { name: 'Yetkazib berish', path: '/delivery', icon: '🚚' },
    { name: 'Ulgurji savdo', path: '/wholesale', icon: '📦' },
    { name: 'Korporativ mijozlar', path: '/corporate', icon: '🏢' },
    { name: 'Sifat kafolati', path: '/quality', icon: '⭐' },
    { name: 'Qo\'llab-quvvatlash', path: '/support', icon: '🔧' },
    { name: 'Aksiyalar', path: '/promotions', icon: '🎁' }
  ];

  const socialLinks = [
    { name: 'Facebook', url: '#', icon: '📘', color: '#1877F2' },
    { name: 'Instagram', url: '#', icon: '📷', color: '#E4405F' },
    { name: 'Telegram', url: '#', icon: '✈️', color: '#0088CC' },
    { name: 'YouTube', url: '#', icon: '📺', color: '#FF0000' },
    { name: 'LinkedIn', url: '#', icon: '💼', color: '#0A66C2' }
  ];

  const paymentMethods = [
    { name: 'Visa', icon: '💳' },
    { name: 'MasterCard', icon: '💳' },
    { name: 'Payme', icon: '📱' },
    { name: 'Click', icon: '⚡' },
    { name: 'Uzcard', icon: '💳' },
    { name: 'Humo', icon: '💳' }
  ];

  const awards = [
    { name: 'Eng yaxshi startup 2023', issuer: 'O\'zbekiston IT Park' },
    { name: 'Sifat mukofoti 2024', issuer: 'Oʻzstandart' },
    { name: 'Innovatsion loyiha', issuer: 'Agro Innovatsiya' }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (path) => {
    setActiveLink(path);
    // Here you would typically use React Router for navigation
    console.log(`Navigating to: ${path}`);
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Company Info & Newsletter */}
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-container">
                <span className="logo-icon">🌾</span>
                <div>
                  <h3>AgroMarket</h3>
                  <p>Tabiiy qishloq mahsulotlari</p>
                </div>
              </div>
            </div>
            
            <p className="footer-description">
              O'zbekistonning eng ishonchli qishloq xo'jaligi mahsulotlari platformasi. 
              Sifat va ishonch - bizning kafolatimiz.
            </p>

            {/* Newsletter Subscription */}
            <div className="newsletter-section">
              <h4>Yangiliklarga Obuna Bo'ling</h4>
              {isSubscribed ? (
                <div className="success-message">
                  ✅ Rahmat! Siz muvaffaqiyatli obuna bo'ldingiz.
                </div>
              ) : (
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <div className="input-group">
                    <input
                      type="email"
                      placeholder="Email manzilingiz"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit" className="subscribe-btn">
                      Obuna Bo'lish
                    </button>
                  </div>
                  <p className="newsletter-note">
                    Yangi mahsulotlar va aksiyalar haqida birinchi bo'lib xabardor bo'ling
                  </p>
                </form>
              )}
            </div>

            {/* Social Links */}
            <div className="social-section">
              <h4>Bizni Kuzatib Boring</h4>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="social-link"
                    style={{ '--social-color': social.color }}
                    title={social.name}
                  >
                    <span className="social-icon">{social.icon}</span>
                    <span className="social-tooltip">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Tez Havolalar</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.path}
                    className={`footer-link ${activeLink === link.path ? 'active' : ''}`}
                    onClick={() => handleLinkClick(link.path)}
                  >
                    <span className="link-icon">{link.icon}</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Awards Section */}
            <div className="awards-section">
              <h5>Mukofotlar</h5>
              <div className="awards-list">
                {awards.map((award, index) => (
                  <div key={index} className="award-item">
                    <span className="award-badge">🏆</span>
                    <div className="award-info">
                      <strong>{award.name}</strong>
                      <span>{award.issuer}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h4>Xizmatlar</h4>
            <ul className="footer-links">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.path}
                    className={`footer-link ${activeLink === service.path ? 'active' : ''}`}
                    onClick={() => handleLinkClick(service.path)}
                  >
                    <span className="link-icon">{service.icon}</span>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Download App */}
            <div className="app-download">
              <h5>Ilovani Yuklab Oling</h5>
              <div className="app-buttons">
                <button className="app-btn google-play">
                  <span className="app-icon">📱</span>
                  <div className="app-info">
                    <span>Google Play</span>
                    <small>Yuklab olish</small>
                  </div>
                </button>
                <button className="app-btn app-store">
                  <span className="app-icon">📱</span>
                  <div className="app-info">
                    <span>App Store</span>
                    <small>Yuklab olish</small>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Aloqa Ma'lumotlari</h4>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <strong>Manzil</strong>
                  <span>Toshkent shahar, Yunusobod tumani</span>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <strong>Telefon</strong>
                  <a href="tel:+998901234567">+998 90 123 45 67</a>
                  <a href="tel:+998712345678">+998 71 234 56 78</a>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:info@agromarket.uz">info@agromarket.uz</a>
                  <a href="mailto:support@agromarket.uz">support@agromarket.uz</a>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">🕒</span>
                <div>
                  <strong>Ish vaqti</strong>
                  <span>Dushanba - Juma: 08:00 - 20:00</span>
                  <span>Shanba - Yakshanba: 09:00 - 18:00</span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="payment-methods">
              <h5>Qabul Qilinadigan To'lovlar</h5>
              <div className="payment-icons">
                {paymentMethods.map((method, index) => (
                  <span key={index} className="payment-icon" title={method.name}>
                    {method.icon}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright-section">
              <p>&copy; 2024 AgroMarket. Barcha huquqlar himoyalangan.</p>
              <div className="security-badges">
                <span className="security-badge">🔒 SSL Himoyalangan</span>
                <span className="security-badge">✅ ISO 9001 Sertifikati</span>
              </div>
            </div>
            
            <div className="footer-bottom-links">
              <a href="#privacy">Maxfiylik siyosati</a>
              <a href="#terms">Foydalanish shartlari</a>
              <a href="#cookies">Cookie sozlamalari</a>
              <a href="#sitemap">Sayt xaritasi</a>
            </div>

            <button className="scroll-to-top" onClick={scrollToTop} title="Yuqoriga chiqish">
              ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;