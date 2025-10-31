import React from 'react';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      icon: '🚜',
      title: 'Fermerlar bilan Hamkorlik',
      description: 'Mahalliy fermerlar bilan bevosita hamkorlik qilamiz',
      features: ['To\'g\'ridan-to\'g\'ri sotib olish', 'Adolatli narxlar', 'Uzoq muddatli shartnomalar']
    },
    {
      icon: '🚚',
      title: 'Tez Yetkazib Berish',
      description: 'Buyurtmalarni 24 soat ichida yetkazib beramiz',
      features: ['Toshkent bo\'ylab bepul yetkazish', 'O\'zbekiston bo\'ylab yetkazish', 'Kunlik yangi mahsulotlar']
    },
    {
      icon: '💼',
      title: 'Korporativ Xizmatlar',
      description: 'Kompaniyalar uchun maxsus yechimlar',
      features: ['Ommaviy buyurtmalar', 'Shartnomalı xizmat', 'Hisobot va analitika']
    },
    {
      icon: '🎁',
      title: 'Sovg`a Kartalari',
      description: 'Sevimlilaringizga tabiiy sovg\'alar',
      features: ['Raqamli sovg\'a kartalari', 'Maxsus to\'plamlar', 'Korporativ sovg\'alar']
    },
    {
      icon: '🌱',
      title: 'Ekologik Maslahat',
      description: 'Sog\'lom ovqatlanish bo\'yicha maslahat',
      features: ['Dietologlar maslahati', 'Retseptlar', 'Ovqatlanish rejalari']
    },
    {
      icon: '📦',
      title: 'Oborka Xizmati',
      description: 'Maxsus oborka va qadoqlash',
      features: ['Sovg\'a oborkasi', 'Korporativ to\'plamlar', 'Maxsus qadoqlash']
    }
  ];

  return (
    <div className="services-page">
      <div className="container">
        <div className="services-hero">
          <h1>Bizning Xizmatlar</h1>
          <p>Keng qamrovli qishloq xo'jaligi yechimlari</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
              <button className="service-btn">Batafsil</button>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <h2>Xizmatlarimizdan Foydalaning</h2>
          <p>Bizning xizmatlarimiz sizning ehtiyojlaringizga moslashtirilgan</p>
          <div className="cta-buttons">
            <button className="cta-btn primary">Hoziroq Bog'laning</button>
            <button className="cta-btn secondary">Katalogni Yuklab Olish</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;