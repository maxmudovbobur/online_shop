import React, { useState, useEffect } from 'react';
import '../styles/CategoryFilter.css';

const CategoryFilter = ({ selectedCategory, onCategoryChange, showFilters = false }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [sortBy, setSortBy] = useState('default');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Backenddan kategoriyalarni olish
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:2004/cate/getCategory");
      
      if (res.ok) {
        const result = await res.json();
        setCategories(result);
      } else {
        throw new Error('Kategoriyalarni yuklab boʻlmadi');
      }
    } catch (error) {
      console.error('Kategoriya xatosi:', error);
      setError(error.message);
      // Agar backenddan olinmasa, faqat "Hammasi" kategoriyasini ko'rsatish
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const sortOptions = [
    { value: 'default', label: 'Standart tartib', icon: '📋' },
    { value: 'price-low', label: 'Arzondan qimmatga', icon: '💰' },
    { value: 'price-high', label: 'Qimmatdan arzonga', icon: '💎' },
    { value: 'name', label: 'Nomi boʻyicha', icon: '🔤' },
    { value: 'popular', label: 'Mashhurligi', icon: '🔥' },
    { value: 'new', label: 'Yangi mahsulotlar', icon: '🆕' }
  ];

  const handlePriceChange = (min, max) => {
    setPriceRange([min, max]);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    // Sort logic would be implemented in parent component
  };

  const clearFilters = () => {
    onCategoryChange('Hammasi');
    setPriceRange([0, 100]);
    setSortBy('default');
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedCategory !== 'Hammasi') count++;
    if (priceRange[0] > 0 || priceRange[1] < 100) count++;
    if (sortBy !== 'default') count++;
    return count;
  };

  // Loading holati
  if (loading) {
    return (
      <div className="category-filter-container">
        <div className="loading-categories">
          <div className="loading-spinner"></div>
          <p>Kategoriyalar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  // Xato holati - backenddan kategoriya olinmagan
  if (error && categories.length === 0) {
    return (
      <div className="category-filter-container">
        <div className="error-message">
          <p>❌ Kategoriyalar mavjud emas</p>
          <p className="error-detail">Iltimos, backend server ishlayotganligiga ishonch hosil qiling</p>
          <button onClick={fetchCategories} className="retry-btn">
            Qayta urinish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="category-filter-container">
      {/* Main Category Filter */}
      <div className="category-filter-section">
        <div className="filter-header">
          <h3>Kategoriyalar</h3>
          <span className="filter-count">{getActiveFiltersCount()} ta filter qoʻllangan</span>
        </div>
        
        <div className="categories-grid">
          {/* "Hammasi" kategoriyasi - har doim mavjud */}
          

          {/* Faqat backenddan kelgan kategoriyalar */}
          {categories.map(category => (
            <div
              key={category._id || category.id}
              className={`category-card ${selectedCategory === category.name ? 'active' : ''}`}
              onClick={() => onCategoryChange(category.name)}
            >
              <div className="category-icon">{category.icon}</div>
              <div className="category-info">
                <h4 className="category-name">{category.name}</h4>
                <p className="category-description">{category.description}</p>
                <span className="product-count">{category.count || 0} mahsulot</span>
              </div>
              <div className="selection-indicator">
                {selectedCategory === category.name && '✓'}
              </div>
            </div>
          ))}
        </div>

        {/* Agar backenddan hech qanday kategoriya kelmasa */}
        {categories.length === 0 && !error && (
          <div className="no-categories-message">
            <p>📁 Hozircha kategoriyalar mavjud emas</p>
            <p>Admin panel orqali kategoriya qo'shing</p>
          </div>
        )}
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="advanced-filters">
          <div className="filters-header">
            <button 
              className="filters-toggle"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            >
              <span>Qoʻshimcha Filtrlar</span>
              <span className={`toggle-icon ${showAdvancedFilters ? 'open' : ''}`}>▼</span>
            </button>
            
            {getActiveFiltersCount() > 0 && (
              <button className="clear-filters-btn" onClick={clearFilters}>
                🗑️ Filtrlarni tozalash
              </button>
            )}
          </div>

          {showAdvancedFilters && (
            <div className="filters-content">
              {/* Price Range Filter */}
              <div className="filter-group">
                <h4>Narx oraligʻi</h4>
                <div className="price-range">
                  <div className="price-labels">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                  <div className="range-slider">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={priceRange[0]}
                      onChange={(e) => handlePriceChange(Number(e.target.value), priceRange[1])}
                      className="range-min"
                    />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={priceRange[1]}
                      onChange={(e) => handlePriceChange(priceRange[0], Number(e.target.value))}
                      className="range-max"
                    />
                  </div>
                </div>
              </div>

              {/* Sort Options */}
              <div className="filter-group">
                <h4>Tartiblash</h4>
                <div className="sort-options">
                  {sortOptions.map(option => (
                    <label key={option.value} className="sort-option">
                      <input
                        type="radio"
                        name="sort"
                        value={option.value}
                        checked={sortBy === option.value}
                        onChange={(e) => handleSortChange(e.target.value)}
                      />
                      <span className="option-icon">{option.icon}</span>
                      <span className="option-label">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Quick Filters */}
              <div className="filter-group">
                <h4>Tez Filtrlash</h4>
                <div className="quick-filters">
                  <button className="quick-filter-btn">
                    🚚 Tez yetkazish
                  </button>
                  <button className="quick-filter-btn">
                    💚 Ekologik
                  </button>
                  <button className="quick-filter-btn">
                    🏷️ Aksiya
                  </button>
                  <button className="quick-filter-btn">
                    ⭐ 4.5+ reyting
                  </button>
                </div>
              </div>

              {/* Availability Filter */}
              <div className="filter-group">
                <h4>Mavjudlik</h4>
                <label className="checkbox-option">
                  <input type="checkbox" defaultChecked />
                  <span className="checkmark"></span>
                  Faqat mavjud mahsulotlar
                </label>
                <label className="checkbox-option">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Tez yetkazib berish
                </label>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mobile Filter Button */}
      <div className="mobile-filters">
        <button className="mobile-filter-btn">
          🔍 Filtrlash
          {getActiveFiltersCount() > 0 && (
            <span className="filter-badge">{getActiveFiltersCount()}</span>
          )}
        </button>
      </div>
    </div>
  );
};

export default CategoryFilter;