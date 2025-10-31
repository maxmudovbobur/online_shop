import React, { useState } from 'react';
import '../styles/Team.css';

const Team = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: "Azizbek Ismoilov",
      position: "Bosh Direktor",
      department: "Rahbariyat",
      experience: "10 yil",
      description: "10 yillik tajribaga ega qishloq xo'jaligi mutaxassisi. Kompaniyamizni rivojlantirish va strategik yo'nalishlarni belgilash.",
      skills: ["Strategik Rejalashtirish", "Biznes Rivojlanti", "Moliyaviy Boshqaruv"],
      email: "azizbek@agromart.uz",
      phone: "+99890 123 45 67",
      joinDate: "2018-yil"
    },
    {
      id: 2,
      name: "Dilnoza Xasanova",
      position: "Sotish Menejeri",
      department: "Sotish",
      experience: "7 yil",
      description: "Mijozlar bilan ishlash bo'yicha mutaxassis. Sotish jarayonlarini optimallashtirish va mijozlar bazasini kengaytirish.",
      skills: ["Mijozlar bilan Ish", "Sotish Strategiyasi", "Bozor Tahlili"],
      email: "dilnoza@agromart.uz",
      phone: "+99890 234 56 78",
      joinDate: "2019-yil"
    },
    {
      id: 3,
      name: "Javohir Tursunov",
      position: "Logistika Menejeri",
      department: "Logistika",
      experience: "8 yil",
      description: "Yetkazib berish tizimlarini boshqarish bo'yicha mutaxassis. Samarali logistika zanjirini yaratish va boshqarish.",
      skills: ["Logistika Boshqaruvi", "Zanjir Optimizatsiyasi", "Transport"],
      email: "javohir@agromart.uz",
      phone: "+99890 345 67 89",
      joinDate: "2018-yil"
    },
    {
      id: 4,
      name: "Madina Karimova",
      position: "Sifat Nazorati Menejeri",
      department: "Sifat Nazorati",
      experience: "6 yil",
      description: "Mahsulot sifatini nazorat qilish bo'yicha mutaxassis. Xalqaro standartlar asosida sifat nazorati tizimini joriy etish.",
      skills: ["Sifat Nazorati", "Standartlashtirish", "Monitoring"],
      email: "madina@agromart.uz",
      phone: "+99890 456 78 90",
      joinDate: "2020-yil"
    },
    {
      id: 5,
      name: "Sherzod Yo'ldoshev",
      position: "Fermerlar bilan Hamkorlik Menejeri",
      department: "Hamkorlik",
      experience: "9 yil",
      description: "Fermer xo'jaliklari bilan ishlash bo'yicha mutaxassis. Fermerlar bilan uzoq muddatli hamkorlik munosabatlarini yo'lga qo'yish.",
      skills: ["Hamkorlik", "Fermerlar bilan Ish", "Shartnomalar"],
      email: "sherzod@agromart.uz",
      phone: "+99890 567 89 01",
      joinDate: "2017-yil"
    },
    {
      id: 6,
      name: "Zarina Norboyeva",
      position: "Mijozlar Xizmati Menejeri",
      department: "Mijozlar Xizmati",
      experience: "5 yil",
      description: "Mijozlar qo'llab-quvvatlash bo'yicha mutaxassis. Mijozlar qoniqishini oshirish va shikoyatlar bilan ishlash.",
      skills: ["Mijozlar Qo'llabi", "Kommunikatsiya", "Muammolarni Hal Qilish"],
      email: "zarina@agromart.uz",
      phone: "+99890 678 90 12",
      joinDate: "2021-yil"
    },
    {
      id: 7,
      name: "Bekzod Rahimov",
      position: "IT Menejeri",
      department: "Texnologiya",
      experience: "6 yil",
      description: "Axborot texnologiyalari bo'yicha mutaxassis. Kompaniyaning texnologik infratuzilmasini rivojlantirish va boshqarish.",
      skills: ["Dasturlash", "Tizimlar Boshqaruvi", "Innovatsiyalar"],
      email: "bekzod@agromart.uz",
      phone: "+99890 789 01 23",
      joinDate: "2020-yil"
    },
    {
      id: 8,
      name: "Fotima Ismoilova",
      position: "Marketing Menejeri",
      department: "Marketing",
      experience: "5 yil",
      description: "Marketing strategiyalari va brend menejmenti bo'yicha mutaxassis. Kompaniya imijini shakllantirish va marketing kampaniyalarini boshqarish.",
      skills: ["Digital Marketing", "Brend Menejment", "SMM"],
      email: "fotima@agromart.uz",
      phone: "+99890 890 12 34",
      joinDate: "2021-yil"
    }
  ];

  const departments = [
    { id: 'all', name: 'Barchasi', count: teamMembers.length },
    { id: 'rahbariyat', name: 'Rahbariyat', count: teamMembers.filter(m => m.department === 'Rahbariyat').length },
    { id: 'sotish', name: 'Sotish', count: teamMembers.filter(m => m.department === 'Sotish').length },
    { id: 'logistika', name: 'Logistika', count: teamMembers.filter(m => m.department === 'Logistika').length },
    { id: 'sifat', name: 'Sifat Nazorati', count: teamMembers.filter(m => m.department === 'Sifat Nazorati').length },
    { id: 'hamkorlik', name: 'Hamkorlik', count: teamMembers.filter(m => m.department === 'Hamkorlik').length },
    { id: 'mijozlar', name: 'Mijozlar Xizmati', count: teamMembers.filter(m => m.department === 'Mijozlar Xizmati').length },
    { id: 'texnologiya', name: 'Texnologiya', count: teamMembers.filter(m => m.department === 'Texnologiya').length },
    { id: 'marketing', name: 'Marketing', count: teamMembers.filter(m => m.department === 'Marketing').length }
  ];

  const filteredMembers = teamMembers.filter(member => {
    if (activeTab === 'all') return true;
    return member.department.toLowerCase().includes(activeTab);
  });

  const openModal = (member) => {
    setSelectedMember(member);
  };

  const closeModal = () => {
    setSelectedMember(null);
  };

  const generateInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  const getDepartmentColor = (department) => {
    const colors = {
      'Rahbariyat': '#10b981',
      'Sotish': '#3b82f6',
      'Logistika': '#f59e0b',
      'Sifat Nazorati': '#ef4444',
      'Hamkorlik': '#8b5cf6',
      'Mijozlar Xizmati': '#06b6d4',
      'Texnologiya': '#84cc16',
      'Marketing': '#ec4899'
    };
    return colors[department] || '#6b7280';
  };

  return (
    <div className="team-page">
      <div className="container">
        {/* Hero Section */}
        <div className="team-hero">
          <h1 className="team-title">Bizning Professional Jamoa</h1>
          <p className="team-subtitle">
            Tajribali mutaxassislar jamoasi - sizning ishonchingiz va muvaffaqiyatingiz kafolati
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Professional Xodim</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">8</div>
              <div className="stat-label">Bo'lim</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">5+</div>
              <div className="stat-label">Yillik Tajriba</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Mijozlar Qoniqishi</div>
            </div>
          </div>
        </div>

        {/* Department Filters */}
        <div className="department-filters">
          <div className="filters-scroll">
            {departments.map(dept => (
              <button
                key={dept.id}
                className={`filter-btn ${activeTab === dept.id ? 'active' : ''}`}
                onClick={() => setActiveTab(dept.id)}
              >
                <span className="filter-text">{dept.name}</span>
                <span className="filter-count">{dept.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="team-grid">
          {filteredMembers.map(member => (
            <div 
              key={member.id} 
              className="team-card"
              onClick={() => openModal(member)}
            >
              <div className="member-avatar" style={{ backgroundColor: getDepartmentColor(member.department) }}>
                {generateInitials(member.name)}
              </div>
              <div className="member-info">
                <h3 className="member-name">{member.name}</h3>
                <p className="member-position">{member.position}</p>
                <div className="member-department" style={{ color: getDepartmentColor(member.department) }}>
                  {member.department}
                </div>
                <p className="member-experience">📅 {member.experience} tajriba</p>
                <div className="member-skills">
                  {member.skills.slice(0, 2).map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                  {member.skills.length > 2 && (
                    <span className="skill-tag more">+{member.skills.length - 2}</span>
                  )}
                </div>
              </div>
              <div className="member-contact">
                <button className="contact-btn">Batafsil</button>
              </div>
            </div>
          ))}
        </div>

        {/* Join Team Section */}
        <div className="team-join">
          <div className="join-content">
            <h2>Bizning Jamoada Ishlashni Xohlaysizmi?</h2>
            <p>
              Biz doimo yangi iste'dodlarni qidiramiz. Agar siz o'zingizni rivojlantirmoqchi 
              bo'lsangiz va jamoaviy ishga intilsangiz, biz sizni kutamiz!
            </p>
            <div className="join-benefits">
              <div className="benefit-item">
                <span className="benefit-icon">💼</span>
                <span>Professional Rivojlanish</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🤝</span>
                <span>Qulay Ish Sharotilari</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">📈</span>
                <span>Karyera O'sishi</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🎯</span>
                <span>Zamonaviy Loyihalar</span>
              </div>
            </div>
            <div className="join-actions">
              <button className="join-btn primary">Vakansiyalarni Ko'rish</button>
              <button className="join-btn secondary">CV Yuborish</button>
            </div>
          </div>
        </div>

        {/* Member Modal */}
        {selectedMember && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal}>×</button>
              
              <div className="modal-header">
                <div 
                  className="modal-avatar"
                  style={{ backgroundColor: getDepartmentColor(selectedMember.department) }}
                >
                  {generateInitials(selectedMember.name)}
                </div>
                <div className="modal-title">
                  <h2>{selectedMember.name}</h2>
                  <p className="modal-position">{selectedMember.position}</p>
                  <p 
                    className="modal-department"
                    style={{ color: getDepartmentColor(selectedMember.department) }}
                  >
                    {selectedMember.department}
                  </p>
                </div>
              </div>

              <div className="modal-body">
                <div className="modal-info">
                  <div className="info-item">
                    <span className="info-label">📅 Tajriba:</span>
                    <span>{selectedMember.experience}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">🏢 Qo'shilgan sana:</span>
                    <span>{selectedMember.joinDate}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">📧 Email:</span>
                    <a href={`mailto:${selectedMember.email}`}>{selectedMember.email}</a>
                  </div>
                  <div className="info-item">
                    <span className="info-label">📞 Telefon:</span>
                    <a href={`tel:${selectedMember.phone}`}>{selectedMember.phone}</a>
                  </div>
                </div>

                <div className="modal-description">
                  <h4>Ma'suliyatlar</h4>
                  <p>{selectedMember.description}</p>
                </div>

                <div className="modal-skills">
                  <h4>Ko'nikmalar</h4>
                  <div className="skills-list">
                    {selectedMember.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button className="btn-primary">Bog'lanish</button>
                <button className="btn-secondary" onClick={closeModal}>Yopish</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Team;