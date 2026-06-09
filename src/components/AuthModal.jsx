import React, { useState, useEffect } from 'react';
import '../styles/AuthModal.css';

const AuthModal = ({ isLogin, onClose, onSwitchMode, onSignIn, onSignUp }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [animateIn, setAnimateIn] = useState(false);
  const [particles, setParticles] = useState([]);

  // Namangan animatsiyali zarralar
  useEffect(() => {
    setAnimateIn(true);
    
    // Namangan tabiatidan ilhomlangan zarralar
    const particleList = [];
    const particleIcons = ['🌾', '🍎', '🍅', '🥬', '🌽', '🍇', '🍊', '🥕', '🧅', '🌻'];
    for (let i = 0; i < 30; i++) {
      particleList.push({
        id: i,
        icon: particleIcons[Math.floor(Math.random() * particleIcons.length)],
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 8 + Math.random() * 10,
        size: 15 + Math.random() * 25
      });
    }
    setParticles(particleList);
  }, []);

  // Foydalanuvchi ma'lumotlarini tekshirish (backendga tegmaydi)
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("userData");
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        console.error("Foydalanuvchi ma'lumotlarini o'qishda xato:", e);
      }
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  // Backendga hech qanday o'zgartirish kiritilmaydi - original API so'rovlari saqlanadi
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (isLogin) {
        const loginData = {
          email: formData.email,
          password: formData.password
        };

        const res = await fetch("http://localhost:2004/root/signin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(loginData)
        });

        if (res.status === 200) {
          const result = await res.json();
          setSuccess("✨ Muvaffaqiyatli kirish! Namangan AgroMarket xush kelibsiz ✨");
          localStorage.setItem("token", result.token);
          localStorage.setItem("userData", JSON.stringify(result.user));
          setUser(result.user);
          
          if (onSignIn) {
            onSignIn(result.token, result.user);
          }
          
          setTimeout(() => {
            onClose();
          }, 2000);
        } else {
          const errorText = await res.text();
          try {
            const errorResult = JSON.parse(errorText);
            setError(errorResult.message || "❌ Login yoki parol noto'g'ri!");
          } catch {
            setError("❌ Login yoki parol noto'g'ri!");
          }
        }
      } else {
        const registerData = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone
        };

        const res = await fetch("http://localhost:2004/root/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(registerData)
        });

        if (res.ok) {
          const result = await res.json();
          setSuccess("🎉 Foydalanuvchi muvaffaqiyatli yaratildi! Namangan AgroMarket jamoasiga xush kelibsiz 🎉");
          
          if (result.user) {
            localStorage.setItem("userData", JSON.stringify(result.user));
            setUser(result.user);
          }
          
          if (onSignUp) {
            onSignUp(result);
          }
          
          setFormData({
            name: '',
            email: '',
            password: '',
            phone: ''
          });
          
          setTimeout(() => {
            onSwitchMode();
          }, 2000);
        } else {
          const errorText = await res.text();
          try {
            const errorResult = JSON.parse(errorText);
            setError(errorResult.message || "❌ Bu nom bilan ro'yxatdan o'tgan foydalanuvchi mavjud!");
          } catch {
            setError("❌ Bu nom bilan ro'yxatdan o'tgan foydalanuvchi mavjud!");
          }
        }
      }
    } catch (error) {
      console.error("Batafsil xato ma'lumoti:", error);
      setError("⚠️ Tarmoq xatosi! Iltimos, qaytadan urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    setUser(null);
    if (onClose) onClose();
  };

  const getInitials = () => {
    if (!user || !user.name) return "U";
    
    const nameParts = user.name.split(' ');
    if (nameParts.length === 1) {
      return nameParts[0].charAt(0).toUpperCase();
    } else {
      return (nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase();
    }
  };

  const renderAuthButton = () => {
    if (user) {
      return (
        <div className="namangan-profile-section">
          <div className="profile-card">
            <div className="profile-greeting">
              <span className="namangan-badge">🇺🇿 Namangan</span>
            </div>
            <button 
              className="namangan-profile-btn"
              onClick={() => {
                // Profil ma'lumotlari - Namangan uslubida
                alert(`🌾 AgroMarket Namangan\n━━━━━━━━━━━━━━━━━━\n👤 Ism: ${user.name}\n📧 Email: ${user.email}\n📞 Telefon: ${user.phone || 'Kiritilmagan'}\n📍 Hudud: Namangan, O'zbekiston\n🌱 Qo'shilgan sana: ${new Date().toLocaleDateString()}\n━━━━━━━━━━━━━━━━━━\n🌟 Xurmatli mijoz! 🌟`);
              }}
            >
              <span className="profile-avatar">{getInitials()}</span>
              <div className="profile-info">
                <span className="profile-name">{user.name.split(' ')[0]}</span>
                <span className="profile-label">Namangan Agro</span>
              </div>
              <span className="profile-arrow">▼</span>
            </button>
            <button 
              className="namangan-logout-btn"
              onClick={handleLogout}
            >
              🚪 Chiqish
            </button>
          </div>
        </div>
      );
    } else {
      return (
        <button 
          type="submit" 
          className="namangan-submit-btn"
          disabled={loading}
        >
          {loading ? (
            <span className="loading-spinner">🌀</span>
          ) : (
            <>
              <span className="btn-icon">{isLogin ? '🔑' : '🌱'}</span>
              {isLogin ? 'Namangan Agroga Kirish' : 'Namangan Agroda Ro\'yxatdan O\'tish'}
            </>
          )}
        </button>
      );
    }
  };

  return (
    <div className="namangan-auth-overlay">
      {/* Namangan tabiat zarralari */}
      <div className="namangan-particles">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="namangan-particle"
            style={{
              left: `${particle.left}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              fontSize: `${particle.size}px`,
              position: 'absolute',
              bottom: '-50px',
              opacity: 0.6,
              pointerEvents: 'none'
            }}
          >
            {particle.icon}
          </div>
        ))}
      </div>

      {/* Namangan fon animatsiyasi */}
      <div className="namangan-bg-animation">
        <div className="namangan-waves">
          <div className="wave wave1"></div>
          <div className="wave wave2"></div>
          <div className="wave wave3"></div>
        </div>
        <div className="namangan-sun"></div>
      </div>

      <div className={`namangan-auth-modal ${animateIn ? 'animate-in' : ''}`}>
        <button className="namangan-close-btn" onClick={onClose}>
          <span>✕</span>
        </button>
        
        {/* Namangan logotipi */}
        <div className="namangan-modal-header">
          <div className="namangan-logo">
            <span className="logo-icon">🌾</span>
            <span className="logo-text">AgroMarket</span>
            <span className="logo-location">Namangan</span>
          </div>
          <div className="namangan-header-badge">
            <span>🏔️ Namanganning ishonchli agromarketi</span>
          </div>
        </div>
        
        <h2 className="namangan-modal-title">
          {isLogin ? (
            <>
              <span className="title-icon">🔐</span>
              Tizimga Kirish
            </>
          ) : (
            <>
              <span className="title-icon">🌱</span>
              Ro'yxatdan O'tish
            </>
          )}
        </h2>
        
        <p className="namangan-modal-subtitle">
          {isLogin 
            ? "Namangan AgroMarketga xush kelibsiz! Hisobingizga kiring" 
            : "Namangan AgroMarket jamoasiga qo'shiling, birinchi bo'lib yangiliklardan xabardor bo'ling"}
        </p>
        
        {error && (
          <div className="namangan-error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}
        {success && (
          <div className="namangan-success-message">
            <span className="success-icon">✅</span>
            {success}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="namangan-auth-form">
          {!isLogin && (
            <div className="namangan-form-group floating-group">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder=" "
                required
                disabled={loading}
                className="floating-input"
              />
              <label className="floating-label">
                <span className="label-icon">👤</span>
                Ism Familya
              </label>
              <div className="input-border"></div>
            </div>
          )}
          
          <div className="namangan-form-group floating-group">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder=" "
              required
              disabled={loading}
              className="floating-input"
            />
            <label className="floating-label">
              <span className="label-icon">📧</span>
              Email
            </label>
            <div className="input-border"></div>
          </div>
          
          <div className="namangan-form-group floating-group">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder=" "
              required
              disabled={loading}
              className="floating-input"
            />
            <label className="floating-label">
              <span className="label-icon">🔒</span>
              Parol
            </label>
            <div className="input-border"></div>
          </div>
          
          {!isLogin && (
            <div className="namangan-form-group floating-group">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder=" "
                disabled={loading}
                className="floating-input"
              />
              <label className="floating-label">
                <span className="label-icon">📞</span>
                Telefon
              </label>
              <div className="input-border"></div>
            </div>
          )}
          
          <div className="namangan-form-footer">
            <label className="namangan-checkbox">
              <input type="checkbox" defaultChecked />
              <span className="checkmark"></span>
              <span className="checkbox-text">Eslab qolish</span>
            </label>
            {isLogin && (
              <button type="button" className="forgot-password">
                Parolni unutdingizmi?
              </button>
            )}
          </div>
          
          {renderAuthButton()}
        </form>
        
        {!user && (
          <div className="namangan-auth-switch">
            <div className="switch-divider">
              <span></span>
              <span className="divider-text">yoki</span>
              <span></span>
            </div>
            <p>
              {isLogin ? "Hisobingiz yo'qmi?" : "Allaqachon hisobingiz bormi?"}
              <button 
                type="button" 
                onClick={onSwitchMode}
                disabled={loading}
                className="switch-mode-btn"
              >
                {isLogin ? (
                  <>
                    <span>🌱</span>
                    Ro'yxatdan o'tish
                  </>
                ) : (
                  <>
                    <span>🔑</span>
                    Tizimga kirish
                  </>
                )}
              </button>
            </p>
          </div>
        )}

        {/* Namangan footer */}
        <div className="namangan-modal-footer">
          <div className="namangan-stats">
            <span>🌾 120+ Fermer</span>
            <span>🍎 200+ Mahsulot</span>
            <span>🌍 15 Davlat</span>
          </div>
          <div className="namangan-contact">
            📧 boburjonmaxmudov5@gmail.com
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;