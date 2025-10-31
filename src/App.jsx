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
import Footer from './components/Footer';  // Yangi import
import { products } from './data/products';
import './styles/App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Hammasi');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [currentPage, setCurrentPage] = useState('home');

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
  }, [searchTerm, selectedCategory]);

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
              </section>

              <section className="products-section">
                <div className="filters">
                  <Search onSearch={setSearchTerm} />
                  <CategoryFilter
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                  />
                </div>

                <ProductList
                  products={filteredProducts}
                  onAddToCart={addToCart}
                />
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
      />

      {renderCurrentPage()}

      <Footer />  {/* Footer qo'shildi */}

      <Cart
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />
    </div>
  );
}

export default App;