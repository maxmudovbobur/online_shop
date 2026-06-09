import React, { useState, useEffect } from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [animateStats, setAnimateStats] = useState(false);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    setTimeout(() => setAnimateStats(true), 300);
  }, []);

  // NAMANGAN MARKAZI - BARCHA MA'LUMOTLAR NAMANGANGA O'ZGARTIRILDI
  const quickLinks = [
    { name: 'Bosh Sahifa', path: '/', icon: '🏠' },
    { name: 'Mahsulotlar', path: '/products', icon: '🛒' },
    { name: 'Biz Haqimizda', path: '/about', icon: '👥' },
    { name: 'Xizmatlar', path: '/services', icon: '⚡' },
    { name: 'Namangan Mahsulotlari', path: '/namangan-products', icon: '🌾' },
    { name: 'Bog\'lanish', path: '/contact', icon: '📞' }
  ];

  const services = [
    { name: 'Yetkazib berish', path: '/delivery', icon: '🚚', desc: 'Namangan bo\'ylab tez yetkazish' },
    { name: 'Ulgurji savdo', path: '/wholesale', icon: '📦', desc: 'Katta hajmdagi xaridlar' },
    { name: 'Eksport xizmati', path: '/export', icon: '✈️', desc: '15+ davlatga eksport' },
    { name: 'Sifat kafolati', path: '/quality', icon: '⭐', desc: 'ISO 9001 sertifikati' },
    { name: 'Qo\'llab-quvvatlash', path: '/support', icon: '🔧', desc: '24/7 texnik yordam' },
    { name: 'Aksiyalar', path: '/promotions', icon: '🎁', desc: 'Namangan chegirmalari' }
  ];

  const socialLinks = [
    { name: 'Facebook', url: 'https://facebook.com/agromarket', icon: '📘', color: '#1877F2' },
    { name: 'Instagram', url: 'https://instagram.com/agromarket', icon: '📷', color: '#E4405F' },
    { name: 'Telegram', url: 'https://t.me/agromarket', icon: '✈️', color: '#0088CC' },
    { name: 'YouTube', url: 'https://youtube.com/agromarket', icon: '📺', color: '#FF0000' },
    { name: 'LinkedIn', url: 'https://linkedin.com/company/agromarket', icon: '💼', color: '#0A66C2' },
    { name: 'WhatsApp', url: 'https://wa.me/998901234567', icon: '💬', color: '#25D366' }
  ];

  const paymentMethods = [
    { name: 'Visa', icon: '💳', color: '#1A1F71' },
    { name: 'MasterCard', icon: '💳', color: '#EB001B' },
    { name: 'Payme', icon: '📱', color: '#00BFFF' },
    { name: 'Click', icon: '⚡', color: '#7CB342' },
    { name: 'Uzcard', icon: '💳', color: '#008000' },
    { name: 'Humo', icon: '💳', color: '#FF6B00' }
  ];

  const globalStats = [
    { icon: '🌾', value: '120+', label: 'Fermer Xo\'jaliklari', trend: '+25%' },
    { icon: '🍎', value: '500+', label: 'Mahsulot Turlari', trend: '+15%' },
    { icon: '🌍', value: '25+', label: 'Eksport Davlatlari', trend: '+8' },
    { icon: '👥', value: '50K+', label: 'Mamnun Mijozlar', trend: '+128%' },
    { icon: '⭐', value: '4.9', label: 'Mijoz Reytingi', trend: '⭐ 5 yulduz' },
    { icon: '🚚', value: '24/7', label: 'Qo\'llab-quvvatlash', trend: '7 kun' }
  ];

  const awards = [
    { name: 'Eng yaxshi agro platforma 2024', issuer: 'O\'zbekiston IT Park', year: '2024', icon: '🏆' },
    { name: 'Sifat mukofoti 2024', issuer: 'Oʻzstandart', year: '2024', icon: '🥇' },
    { name: 'Innovatsion loyiha 2023', issuer: 'Agro Innovatsiya', year: '2023', icon: '💡' },
    { name: 'Xalqaro sifat sertifikati', issuer: 'ISO 9001:2024', year: '2024', icon: '📜' }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (path, e) => {
    e.preventDefault();
    setActiveLink(path);
    console.log(`Navigating to: ${path}`);
    // React Router bilan ishlash uchun
    // navigate(path);
  };

  return (
    <footer className="footer-global">
      <div className="footer-bg-pattern"></div>
      <div className="footer-stars">
        {[...Array(50)].map((_, i) => (
          <div key={i} className="star" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`
          }}></div>
        ))}
      </div>

      <div className="footer-container">
        {/* GLOBAL STATS SECTION */}
        <div className="global-stats-section">
          <div className="stats-header">
            <span className="stats-badge">🌾 GLOBAL STATISTIKA</span>
            <h3>Namangan AgroMarket <span className="highlight">raqamlarda</span></h3>
          </div>
          <div className="stats-grid">
            {globalStats.map((stat, index) => (
              <div key={index} className={`stat-card-global ${animateStats ? 'animated' : ''}`}>
                <div className="stat-icon-global">{stat.icon}</div>
                <div className="stat-content">
                  <span className="stat-value-global">{stat.value}</span>
                  <span className="stat-label-global">{stat.label}</span>
                  <span className="stat-trend">{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN FOOTER CONTENT */}
        <div className="footer-main-content">
          {/* Company Info */}
          <div className="footer-section-global">
            <div className="footer-logo-global">
              <div className="logo-3d-animation">
                <span className="logo-icon-global">🌾</span>
                <div className="logo-rings">
                  <div className="ring"></div>
                  <div className="ring"></div>
                  <div className="ring"></div>
                </div>
              </div>
              <div className="logo-text-global">
                <h3>AGROMARKET <span>NAMANGAN</span></h3>
                <p>O'zbekistonning global agro markazi</p>
              </div>
            </div>
            
            <p className="footer-description-global">
              Namangan shahrining eng yirik agro platformasi. <strong>120+ fermer</strong> va 
              <strong> 500+ mahsulot</strong> bilan 25+ davlatga xizmat ko'rsatamiz.
            </p>

            {/* Newsletter */}
            <div className="newsletter-global">
              <h4>📧 Yangiliklarga obuna bo'ling</h4>
              {isSubscribed ? (
                <div className="success-message-global">
                  <span>✅</span>
                  <div>
                    <strong>Rahmat!</strong>
                    <p>Siz muvaffaqiyatli obuna bo'ldingiz.</p>
                  </div>
                </div>
              ) : (
                <form className="newsletter-form-global" onSubmit={handleSubscribe}>
                  <div className="input-group-global">
                    <span className="input-icon">📧</span>
                    <input
                      type="email"
                      placeholder="Email manzilingiz"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit" className="subscribe-btn-global">
                      Obuna bo'lish →
                    </button>
                  </div>
                  <p className="newsletter-note-global">
                    Yangi mahsulotlar va aksiyalar haqida birinchi bo'lib xabardor bo'ling
                  </p>
                </form>
              )}
            </div>

            {/* Social Links */}
            <div className="social-global">
              <h4>🌐 Bizni kuzatib boring</h4>
              <div className="social-links-global">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link-global"
                    style={{ '--social-color': social.color }}
                    title={social.name}
                  >
                    <span className="social-icon-global">{social.icon}</span>
                    <span className="social-name">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section-global">
            <h4 className="section-title-global">🔗 Tez havolalar</h4>
            <ul className="footer-links-global">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.path}
                    className={`footer-link-global ${activeLink === link.path ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(link.path, e)}
                  >
                    <span className="link-icon-global">{link.icon}</span>
                    <span>{link.name}</span>
                    <span className="link-arrow">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section-global">
            <h4 className="section-title-global">⭐ Xizmatlarimiz</h4>
            <ul className="services-list-global">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.path}
                    className="service-link-global"
                    onClick={(e) => handleLinkClick(service.path, e)}
                  >
                    <span className="service-icon">{service.icon}</span>
                    <div className="service-info">
                      <span className="service-name">{service.name}</span>
                      <span className="service-desc">{service.desc}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Awards */}
          <div className="footer-section-global">
            <h4 className="section-title-global">📍 Aloqa ma'lumotlari</h4>
            <div className="contact-info-global">
              <div className="contact-item-global">
                <span className="contact-icon-global">📍</span>
                <div>
                  <strong>Manzil</strong>
                  <span>Namangan shahar, Markaziy Agro Hub</span>
                  <span className="small">Bobur ko'chasi, 123-uy</span>
                </div>
              </div>
              
              <div className="contact-item-global">
                <span className="contact-icon-global">📞</span>
                <div>
                  <strong>Telefon</strong>
                  <a href="tel:+998901234567">+998 93 008 74 40</a>
                  <a href="tel:+998712345678">+998 93 228 33 63</a>
                </div>
              </div>
              
              <div className="contact-item-global">
                <span className="contact-icon-global">📧</span>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:boburjonmaxmudov5@gmail.com">boburjonmaxmudov5@gmail.com</a>
                  <a href="mailto:info@agromarket.uz">info@agromarket.uz</a>
                </div>
              </div>
              
              <div className="contact-item-global">
                <span className="contact-icon-global">🕒</span>
                <div>
                  <strong>Ish vaqti</strong>
                  <span>Dushanba - Juma: 08:00 - 20:00</span>
                  <span>Shanba - Yakshanba: 09:00 - 18:00</span>
                </div>
              </div>
            </div>

            {/* Awards */}
            <div className="awards-global">
              <h4>🏆 Mukofotlarimiz</h4>
              <div className="awards-list-global">
                {awards.map((award, index) => (
                  <div key={index} className="award-item-global">
                    <span className="award-icon">{award.icon}</span>
                    <div className="award-info-global">
                      <strong>{award.name}</strong>
                      <span>{award.issuer}</span>
                      <small>{award.year}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="payment-global">
              <h4>💳 To'lov tizimlari</h4>
              <div className="payment-methods-global">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="payment-method-item" style={{ '--method-color': method.color }}>
                    <span className="payment-icon">{method.icon}</span>
                    <span className="payment-name">{method.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* App Download Section */}
        <div className="app-download-global">
          <div className="app-content">
            <div className="app-text">
              <span className="app-badge">📱 Mobil ilova</span>
              <h3>Ilovamizni yuklab oling</h3>
              <p>Namangan AgroMarket endi sizning qo'lingizda!</p>
              <div className="app-buttons-global">
                <button className="app-btn-global google">
                  <span className="app-btn-icon">📱</span>
                  <div className="app-btn-text">
                    <small>Google Play</small>
                    <strong>Yuklab olish</strong>
                  </div>
                </button>
                <button className="app-btn-global apple">
                  <span className="app-btn-icon">📱</span>
                  <div className="app-btn-text">
                    <small>App Store</small>
                    <strong>Yuklab olish</strong>
                  </div>
                </button>
              </div>
            </div>
            <div className="app-qr">
              <div className="qr-code">
                <span>📱</span>
                <small>QR kod</small>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom-global">
          <div className="bottom-content">
            <div className="copyright-global">
              <p>© {currentYear} AgroMarket Namangan. Barcha huquqlar himoyalangan.</p>
              <div className="security-badges-global">
                <span className="security-badge">🔒 SSL Sertifikati</span>
                <span className="security-badge">✅ ISO 9001:2024</span>
                <span className="security-badge">🌾 Halal Sertifikati</span>
              </div>
            </div>
            
            <div className="footer-bottom-links-global">
              <a href="#privacy">Maxfiylik siyosati</a>
              <span>|</span>
              <a href="#terms">Foydalanish shartlari</a>
              <span>|</span>
              <a href="#cookies">Cookie sozlamalari</a>
              <span>|</span>
              <a href="#sitemap">Sayt xaritasi</a>
            </div>

            <button className="scroll-to-top-global" onClick={scrollToTop} title="Yuqoriga chiqish">
              <span>↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;