import React, { useState, useEffect } from 'react';
import '../styles/Services.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Backenddan ma'lumotlarni olish
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('http://localhost:2004/server/getServices');
        const data = await response.json();
        setServices(data);
        setLoading(false);
      } catch (error) {
        console.error('Xatolik:', error);
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Loading holati
  if (loading) {
    return (
      <div className="services-page">
        <div className="container">
          <div className="loading">Yuklanmoqda...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="services-page">
      <div className="container">
        <div className="services-hero">
          <h1>Bizning Xizmatlar</h1>
          <p>Keng qamrovli qishloq xo'jaligi yechimlari</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={service.id || index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features && Array.isArray(service.features) ? (
                  service.features.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))
                ) : service.features ? (
                  <li>✓ {service.features}</li>
                ) : null}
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