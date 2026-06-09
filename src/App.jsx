import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Search from './components/Search';
import CategoryFilter from './components/CategoryFilter';
import About from './components/About';
import Contact from './components/Contact';
import Services from './components/Services';
import Team from './components/Team';
import Footer from './components/Footer';  
import AuthModal from './components/AuthModal';
import './styles/App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Hammasi');
  const [products, setProducts] = useState([]); // Backenddan keladigan mahsulotlar
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Auth holatlari
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  // Backenddan mahsulotlarni olish
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:2004/pro/getProduct');
        
        if (!response.ok) {
          throw new Error('Mahsulotlarni olishda xatolik');
        }
        
        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Xatolik:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // LocalStorage dan user ma'lumotlarini o'qish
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

  // Auth modalni ochish
  const openAuthModal = (isLogin = true) => {
    setIsLogin(isLogin);
    setShowAuthModal(true);
  };

  // Auth modalni yopish
  const closeAuthModal = () => {
    setShowAuthModal(false);
  };

  // Login muvaffaqiyatli bo'lganda
  const handleSignIn = (token, userData) => {
    setUser(userData);
    closeAuthModal();
  };

  // Ro'yxatdan o'tish muvaffaqiyatli bo'lganda
  const handleSignUp = (result) => {
    console.log("Ro'yxatdan o'tildi:", result);
  };

  // Chiqish funksiyasi
  const handleSignOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    setUser(null);
  };

  // Modal rejimini o'zgartirish
  const switchAuthMode = () => {
    setIsLogin(!isLogin);
  };

  // Mahsulotlarni filter qilish
  useEffect(() => {
    let filtered = products;

    if (selectedCategory !== 'Hammasi') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, products]);

  // Sahifalarni ko'rsatish
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'services':
        return <Services />;
      case 'team':
        return <Team />;
      case 'home':
      default:
        return (
          <main className="main-content">
            <div className="container">
              <section className="hero-section">
                <h1>Tabiiy qishloq mahsulotlari</h1>
                <p>Eng yangi va sifatli mahsulotlar bir joyda</p>
                {user && (
                  <div className="welcome-message">
                    👋 Xush kelibsiz, {user.name}!
                  </div>
                )}
              </section>

              <section className="products-section">
                <div className="filters">
                  <Search onSearch={setSearchTerm} />
                  <CategoryFilter
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                  />
                </div>

                {loading ? (
                  <div className="loading">Mahsulotlar yuklanmoqda...</div>
                ) : error ? (
                  <div className="error">
                    Xatolik: {error}
                    <button onClick={() => window.location.reload()} className="retry-btn">
                      Qayta urinish
                    </button>
                  </div>
                ) : (
                  <ProductList
                    products={filteredProducts}
                    onAddToCart={addToCart}
                  />
                )}
              </section>
            </div>
          </main>
        );
    }
  };

  // Savatga mahsulot qo'shish
  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Miqdorni yangilash
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Savatdan o'chirish
  const removeFromCart = (productId) => {
    setCartItems(prevItems =>
      prevItems.filter(item => item.id !== productId)
    );
  };

  return (
    <div className="App">
      <Header 
        cartItems={cartItems}
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
        user={user}
        onAuthClick={openAuthModal}
        onSignOut={handleSignOut}
      />

      {renderCurrentPage()}

      <Footer />

      <Cart
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        user={user}
      />

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          isLogin={isLogin}
          onClose={closeAuthModal}
          onSwitchMode={switchAuthMode}
          onSignIn={handleSignIn}
          onSignUp={handleSignUp}
        />
      )}
    </div>
  );
}

export default App;