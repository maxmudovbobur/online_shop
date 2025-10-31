import React from 'react';
import '../styles/About.css';

const About = () => {
  const companyStats = [
    { number: "50+", label: "Hamkor Fermerlar" },
    { number: "10,000+", label: "Mamnun Mijozlar" },
    { number: "5+", label: "Yillik Tajriba" },
    { number: "100+", label: "Mahsulot Turlari" }
  ];

  const milestones = [
    { year: "2020", title: "Asos Solindi", description: "AgroMarket kompaniyasi asos solindi va birinchi mahsulotlar yetkazib berish boshlandi" },
    { year: "2021", title: "Platforma Yaratildi", description: "Onlayn savdo platformasi ishga tushirildi va mijozlar soni 1000+ ga yetdi" },
    { year: "2022", title: "Kengayish", description: "Toshkent bo'ylab yetkazib berish xizmati kengaytirildi" },
    { year: "2023", title: "Mobile App", description: "Mobil ilova chiqarildi va mijozlar soni 5000+ ga yetdi" },
    { year: "2024", title: "Yangi Bosqich", description: "O'zbekiston bo'ylab yetkazib berish xizmati boshlandi" }
  ];

  const teamMembers = [
    { name: "Azizbek Ismoilov", position: "Bosh Direktor", expertise: "Qishloq xo'jaligi, Biznes boshqaruv" },
    { name: "Dilnoza Xasanova", position: "Marketing Menejeri", expertise: "Digital Marketing, Mijozlar bilan ishlash" },
    { name: "Javohir Tursunov", position: "Logistika Menejeri", expertise: "Tashish tizimlari, Sxema optimallashtirish" }
  ];

  const certifications = [
    { name: "ISO 9001:2015", description: "Sifat boshqaruvi tizimi" },
    { name: "Organic Certification", description: "Ekologik toza mahsulotlar" },
    { name: "Food Safety Certificate", description: "Oziq-ovqat xavfsizligi" },
    { name: "Export License", description: "Xalqaro savdo litsenziyasi" }
  ];

  return (
    <div className="about-page">
      <div className="container">
        {/* Hero Section */}
        <div className="about-hero">
          <h1>Biz Haqimizda</h1>
          <p>AgroMarket - Tabiiy qishloq mahsulotlarining ishonchli yetkazib beruvchisi</p>
          <div className="hero-stats">
            {companyStats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mission-vision-section">
          <div className="mission-card">
            <div className="card-icon">🎯</div>
            <h3>Bizning Maqsad</h3>
            <p>
              Har bir o'zbek oilasiga sifatli, tabiiy va arzon qishloq xo'jaligi 
              mahsulotlarini yetkazib berish orqali sog'lom turmush tarzini 
              rivojlantirishga hissa qo'shish.
            </p>
          </div>
          <div className="vision-card">
            <div className="card-icon">🔭</div>
            <h3>Bizning Ko'rinish</h3>
            <p>
              O'zbekistonning yetakchi agrotexnologiya kompaniyasiga aylanish 
              va mintaqada qishloq xo'jaligi sohasida innovatsion yechimlar 
              yetkazib beruvchi bo'lish.
            </p>
          </div>
        </div>

        {/* Company Story */}
        <div className="story-section">
          <h2>📖 Bizning Hikoyamiz</h2>
          <div className="story-content">
            <div className="story-text">
              <p>
                <strong>AgroMarket</strong> 2020-yilda kichik fermer xo'jaligi sifatida 
                boshlangan. Dastlab faqat mahalliy bozorga sabzavot yetkazib 
                berar edik. Mijozlarimizning ishonchi va talabi ortishi bilan 
                biz ham rivojlandik.
              </p>
              <p>
                Bugungi kunda biz O'zbekistonning turli hududlaridagi 50+ 
                fermer xo'jaliklari bilan hamkorlik qilamiz va 10,000+ 
                doimiy mijozlarga xizmat ko'rsatamiz. Bizning jamoamiz 
                qishloq xo'jaligi, texnologiya va logistika sohalarida 
                yuqori malakali mutaxassislardan iborat.
              </p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                🌾 AgroMarket Jamoasi
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="timeline-section">
          <h2>⏳ Rivojlanish Bosqichlari</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-year">{milestone.year}</div>
                <div className="timeline-content">
                  <h4>{milestone.title}</h4>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="values-section">
          <h2>💎 Bizning Qadriyatlarimiz</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h4>Ishonch</h4>
              <p>Mijozlar va hamkorlar bilan ochiq va halol munosabatlar</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⭐</div>
              <h4>Sifat</h4>
              <p>Eng yuqori standartlarga mos mahsulotlar yetkazib berish</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h4>Innovatsiya</h4>
              <p>Doimiy ravishda yangi texnologiyalar va usullarni joriy etish</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌍</div>
              <h4>Barqarorlik</h4>
              <p>Atrof-muhitga hurmat va ekologik barqaror yechimlar</p>
            </div>
          </div>
        </div>

        {/* Leadership Team */}
        <div className="team-section">
          <h2>👥 Rahbariyat Jamoasi</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-member-card">
                <div className="member-avatar">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h4>{member.name}</h4>
                <p className="member-position">{member.position}</p>
                <p className="member-expertise">{member.expertise}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="certifications-section">
          <h2>🏅 Sertifikat va Mukofotlar</h2>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card">
                <div className="cert-icon">📜</div>
                <h4>{cert.name}</h4>
                <p>{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="cta-section">
          <h2>Biz bilan Hamkorlik Qiling</h2>
          <p>Yangi mahsulotlar va xizmatlar haqida birinchi bo'lib xabardor bo'ling</p>
          <div className="cta-buttons">
            <button className="cta-btn primary">Mijoz Bo'ling</button>
            <button className="cta-btn secondary">Hamkor Bo'ling</button>
            <button className="cta-btn outline">Karyera</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;