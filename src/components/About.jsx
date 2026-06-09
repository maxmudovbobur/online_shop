import React, { useEffect, useState } from 'react';
import '../styles/About.css';

const About = () => {
  const [animatedStats, setAnimatedStats] = useState(false);
  const [activeMilestone, setActiveMilestone] = useState(null);
  const [globalNews, setGlobalNews] = useState([]);

  // Namangan algoritmi - real vaqtda global bozor ma'lumotlarini olish
  useEffect(() => {
    // Global agrobiznes yangiliklari (simulyatsiya)
    const fetchGlobalNews = () => {
      const news = [
        { id: 1, title: "🌍 Jahon bozorida paxta narxi 15% ga oshdi", time: "2 soat oldin", region: "Global" },
        { id: 2, title: "🇺🇿 Namangan mevalari Xitoy bozoriga chiqarildi", time: "5 soat oldin", region: "Namangan" },
        { id: 3, title: "📈 O'zbekiston agrosektori 2024-yilda 8.2% o'sdi", time: "1 kun oldin", region: "Global" },
        { id: 4, title: "🚚 Namangan-Toshkent agrologistika koridori ishga tushdi", time: "2 kun oldin", region: "Namangan" },
        { id: 5, title: "🌱 Ekologik toza mahsulotlarga talab 23% ga oshdi", time: "3 kun oldin", region: "Global" }
      ];
      setGlobalNews(news);
    };
    fetchGlobalNews();

    // Statistikalar animatsiyasi
    setTimeout(() => setAnimatedStats(true), 500);

    // Global interaktivlik - harakatlanuvchi fon
    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.clientX) / 50;
      const y = (window.innerHeight / 2 - e.clientY) / 50;
      document.documentElement.style.setProperty('--mouse-x', `${x}px`);
      document.documentElement.style.setProperty('--mouse-y', `${y}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Namangan statistikalari (kengaytirilgan)
  const companyStats = [
    { number: animatedStats ? "120+" : "0", label: "Namangan Fermerlari", icon: "🌾", target: 120 },
    { number: animatedStats ? "25,000+" : "0", label: "Global Mijozlar", icon: "👥", target: 25000 },
    { number: animatedStats ? "8+" : "0", label: "Xalqaro Mukofotlar", icon: "🏆", target: 8 },
    { number: animatedStats ? "200+" : "0", label: "Mahsulot Turlari", icon: "🥬", target: 200 },
    { number: animatedStats ? "15+" : "0", label: "Eksport Davlatlari", icon: "🌍", target: 15 }
  ];

  // Namangan rivojlanish bosqichlari (global miqyosda)
  const milestones = [
    { year: "2020", title: "Namangan Agro Hub", description: "Namangan shahrida birinchi agromarket platformasi asos solindi, mahalliy 30 fermer bilan hamkorlik boshlandi", icon: "🌱", global: false },
    { year: "2021", title: "Global Platforma", description: "Xalqaro savdo maydonchasiga chiqildi. Rossiya, Qozog'iston va Qirg'izistonga birinchi eksportlar amalga oshirildi", icon: "🚀", global: true },
    { year: "2022", title: "ISO Sertifikati", description: "Xalqaro sifat standarti ISO 9001:2015 va ekologik sertifikatlar olindi", icon: "📜", global: true },
    { year: "2023", title: "AI Logistika", description: "Sun'iy intellekt asosidagi logistika tizimi joriy etildi. Yetkazib berish tezligi 40% ga oshdi", icon: "🤖", global: true },
    { year: "2024", title: "Namangan Eksport Markazi", description: "Yevropa va Osiyo bozorlariga to'g'ridan-to'g'ri eksport yo'lga qo'yildi", icon: "🏭", global: true },
    { year: "2025", title: "Global Agrotech Lideri", description: "O'zbekistonning birinchi agro-texnologiya kompaniyasi sifatida jahon tan olinishi", icon: "⭐", global: true, future: true }
  ];

  // Global hamkorlar
  const globalPartners = [
    { name: "FAO", country: "BMT", logo: "🌾", description: "Oziq-ovqat va qishloq xo'jaligi tashkiloti" },
    { name: "ADB", country: "Osiyo", logo: "🏦", description: "Osiyo taraqqiyot banki" },
    { name: "GIZ", country: "Germaniya", logo: "🇩🇪", description: "Xalqaro hamkorlik tashkiloti" },
    { name: "USAID", country: "AQSh", logo: "🇺🇸", description: "Xalqaro rivojlanish agentligi" }
  ];

  // Eksport yo'nalishlari
  const exportDestinations = [
    { country: "Rossiya", volume: "35%", trend: "↑12%", flag: "🇷🇺" },
    { country: "Qozog'iston", volume: "25%", trend: "↑8%", flag: "🇰🇿" },
    { country: "Xitoy", volume: "20%", trend: "↑25%", flag: "🇨🇳" },
    { country: "Yevropa", volume: "15%", trend: "↑18%", flag: "🇪🇺" },
    { country: "BAA", volume: "5%", trend: "↑30%", flag: "🇦🇪" }
  ];

  // Team (Namanganlik va global)
  const teamMembers = [
    { name: "Boburjon Maxmudov", position: "Bosh Direktor & Asoschi", expertise: "Global Agrobiznes, Xalqaro savdo", location: "Namangan", avatar: "BM", email: "boburjonmaxmudov5@gmail.com" },
    { name: "Abdulaziz Karimov", position: "Xalqaro Bo'lim Boshlig'i", expertise: "Xalqaro munosabatlar, Eksport", location: "Namangan/Toshkent", avatar: "AK" },
    { name: "Malika Yunusova", position: "Global Marketing Direktori", expertise: "Digital Marketing, Brending", location: "Namangan/Global", avatar: "MY" },
    { name: "Jasur Xolmatov", position: "AI Logistika Direktori", expertise: "Sun'iy intellekt, Logistika", location: "Namangan", avatar: "JX" },
    { name: "Dr. John Smith", position: "Xalqaro Maslahatchi", expertise: "Agroekonomika, FAO Eksperti", location: "AQSh/Namangan", avatar: "JS" }
  ];

  return (
    <div className="about-page namangan-agro">
      {/* Global dinamik fon */}
      <div className="global-background">
        <div className="particles"></div>
        <div className="namangan-map-overlay"></div>
      </div>

      <div className="container">
        {/* Namangan Hero Section - Global animatsiyalar */}
        <div className="about-hero namangan-hero">
          <div className="hero-badge">
            <span className="badge-icon">🇺🇿</span>
            Namangan - O'zbekiston Agrosanoat Markazi
          </div>
          <h1 className="namangan-title">
            <span className="title-line">AgroMarket</span>
            <span className="title-sub">Namangan</span>
          </h1>
          <p className="hero-description">
            Namangan shahrining eng yirik agromarketi — <strong>120+ fermer</strong> va <strong>25,000+ global mijoz</strong> bilan
            O'zbekiston qishloq xo'jaligining yuksalish markazi
          </p>
          
          {/* Global statistika paneli */}
          <div className="hero-stats global-stats">
            {companyStats.map((stat, index) => (
              <div key={index} className="stat-item animated-stat" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number" data-target={stat.target}>
                  {stat.number}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Namangan algoritmi - real vaqt kuratasi */}
          <div className="namangan-algorithm-card">
            <div className="algorithm-header">
              <span className="algorithm-icon">🧠</span>
              <span className="algorithm-title">Namangan AI Algoritmi</span>
              <span className="algorithm-status">● Real vaqt</span>
            </div>
            <div className="algorithm-data">
              <div className="data-row">
                <span>📊 Namangan bozor indeksi:</span>
                <strong className="positive">↑ +18.4%</strong>
              </div>
              <div className="data-row">
                <span>🚚 Eksport hajmi (2024):</span>
                <strong>$124M</strong>
              </div>
              <div className="data-row">
                <span>🌾 Mavsumiy prognoz:</span>
                <strong>Rekord hosil +23%</strong>
              </div>
              <div className="data-row">
                <span>🤝 Yangi global hamkorlar:</span>
                <strong>+8 davlat</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Global Eksport Yo'nalishlari */}
        <div className="export-section">
          <h2>🌍 Global Eksport Yo'nalishlari</h2>
          <div className="export-map-container">
            <div className="export-list">
              {exportDestinations.map((dest, index) => (
                <div key={index} className="export-item">
                  <span className="export-flag">{dest.flag}</span>
                  <span className="export-country">{dest.country}</span>
                  <div className="export-bar">
                    <div className="export-fill" style={{width: dest.volume}}></div>
                  </div>
                  <span className="export-volume">{dest.volume}</span>
                  <span className="export-trend positive">{dest.trend}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Vision - Global */}
        <div className="mission-vision-section">
          <div className="mission-card global-card">
            <div className="card-icon">🎯</div>
            <h3>Global Missiyamiz</h3>
            <p>
              Namanganni Markaziy Osiyoning agro-texnologiya markaziga aylantirish, 
              O'zbekiston qishloq xo'jaligi mahsulotlarini jahon bozorlariga yetkazib berish 
              va 2030-yilga borib <strong>50+ davlat</strong> bilan hamkorlik qilish.
            </p>
          </div>
          <div className="vision-card global-card">
            <div className="card-icon">🔭</div>
            <h3>Global Ko'rinish</h3>
            <p>
              O‘zbekistonning birinchi <strong>“Unicorn” agrotex kompaniyasi</strong> bo‘lish,
              Namangan viloyatini xalqaro agroinvestitsiya markaziga aylantirish va
              jahon oziq-ovqat xavfsizligiga hissa qo'shish.
            </p>
          </div>
        </div>

        {/* Global Hamkorlar */}
        <div className="partners-section">
          <h2>🤝 Xalqaro Hamkorlarimiz</h2>
          <div className="partners-grid">
            {globalPartners.map((partner, index) => (
              <div key={index} className="partner-card">
                <div className="partner-logo">{partner.logo}</div>
                <h4>{partner.name}</h4>
                <p>{partner.description}</p>
                <span className="partner-country">{partner.country}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline - Global rivojlanish */}
        <div className="timeline-section global-timeline">
          <h2>⏳ Global Rivojlanish Bosqichlari</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div 
                key={index} 
                className={`timeline-item ${milestone.global ? 'global' : ''} ${milestone.future ? 'future' : ''}`}
                onMouseEnter={() => setActiveMilestone(index)}
                onMouseLeave={() => setActiveMilestone(null)}
              >
                <div className="timeline-year">
                  {milestone.year}
                  {milestone.global && <span className="global-badge">🌍 Global</span>}
                </div>
                <div className="timeline-content">
                  <div className="timeline-icon">{milestone.icon}</div>
                  <h4>{milestone.title}</h4>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global yangiliklar */}
        <div className="global-news-section">
          <h2>📰 Global Agro Yangiliklar</h2>
          <div className="news-scroll">
            {globalNews.map(news => (
              <div key={news.id} className="news-card">
                <div className="news-region">{news.region}</div>
                <p className="news-title">{news.title}</p>
                <span className="news-time">{news.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values - Global */}
        <div className="values-section">
          <h2>💎 Global Qadriyatlarimiz</h2>
          <div className="values-grid">
            <div className="value-card global-value">
              <div className="value-icon">🌍</div>
              <h4>Global Barqarorlik</h4>
              <p>BMTning barqaror rivojlanish maqsadlariga mos keladigan agrobiznes</p>
            </div>
            <div className="value-card global-value">
              <div className="value-icon">🤝</div>
              <h4>Inkluzivlik</h4>
              <p>Barcha fermerlarni global qiymat zanjiriga ulash</p>
            </div>
            <div className="value-card global-value">
              <div className="value-icon">💡</div>
              <h4>Innovatsiya</h4>
              <p>Sun'iy intellekt va blokcheyn asosidagi agro-texnologiyalar</p>
            </div>
            <div className="value-card global-value">
              <div className="value-icon">⭐</div>
              <h4>Transparentlik</h4>
              <p>Xalqaro standartlarda sifat va xavfsizlik</p>
            </div>
          </div>
        </div>

        {/* Rahbariyat jamoasi - Namangan markazi */}
        <div className="team-section">
          <h2>👥 Rahbariyat Jamoasi</h2>
          <div className="team-description">
            <p><strong>🏢 Bosh ofis: Namangan shahri, Markaziy Agro Hub</strong></p>
            <p>📧 <strong>boburjonmaxmudov5@gmail.com</strong> - Boshqaruv bilan bog'lanish</p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-member-card">
                <div className="member-avatar">
                  {member.avatar}
                </div>
                <h4>{member.name}</h4>
                <p className="member-position">{member.position}</p>
                <p className="member-expertise">{member.expertise}</p>
                <div className="member-location">
                  📍 {member.location}
                </div>
                {member.email && (
                  <div className="member-email">
                    ✉️ {member.email}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sertifikatlar - Global */}
        <div className="certifications-section">
          <h2>🏅 Global Sertifikatlar</h2>
          <div className="certifications-grid">
            <div className="certification-card">
              <div className="cert-icon">🌱</div>
              <h4>EU Organic</h4>
              <p>Yevropa Ittifoqi ekologik standarti</p>
            </div>
            <div className="certification-card">
              <div className="cert-icon">🇺🇸</div>
              <h4>USDA Organic</h4>
              <p>AQSh organik sertifikati</p>
            </div>
            <div className="certification-card">
              <div className="cert-icon">📋</div>
              <h4>ISO 22000:2018</h4>
              <p>Oziq-ovqat xavfsizligi boshqaruvi</p>
            </div>
            <div className="certification-card">
              <div className="cert-icon">🌾</div>
              <h4>GlobalG.A.P.</h4>
              <p>Global qishloq xo'jaligi amaliyoti</p>
            </div>
            <div className="certification-card">
              <div className="cert-icon">🤝</div>
              <h4>Fair Trade</h4>
              <p>Adolatli savdo sertifikati</p>
            </div>
            <div className="certification-card">
              <div className="cert-icon">🔬</div>
              <h4>HALAL</h4>
              <p>Xalqaro halal sertifikati</p>
            </div>
          </div>
        </div>

        {/* Call to Action - Global */}
        <div className="cta-section global-cta">
          <h2>🌍 Global Hamkor Bo'ling</h2>
          <p>Namangan AgroMarket bilan jahon bozorlariga chiqing</p>
          <div className="cta-buttons">
            <button className="cta-btn primary">
              Eksport Boshqaruvi → <span>boburjonmaxmudov5@gmail.com</span>
            </button>
            <button className="cta-btn secondary">Fermer Bo'ling</button>
            <button className="cta-btn outline">Global Karyera</button>
          </div>
          <div className="namangan-footer">
            <p>🏙️ <strong>AgroMarket Namangan</strong> — Namangan shahrining global agromarketi</p>
            <p>© 2024-2025 Barcha huquqlar himoyalangan | <strong>Bizning sayt: Namangan</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;