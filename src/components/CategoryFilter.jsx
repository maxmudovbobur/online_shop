import React, { useState } from 'react';
import '../styles/CategoryFilter.css';

const CategoryFilter = ({ selectedCategory, onCategoryChange, showFilters = false }) => {
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [sortBy, setSortBy] = useState('default');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const categories = [
    { 
      name: 'Hammasi', 
      icon: '🏠', 
      count: 33,
      description: 'Barcha mahsulotlar'
    },
    { 
      name: 'Sabzavotlar', 
      icon: '🥕', 
      count: 6,
      description: 'Yangi sabzavotlar'
    },
    { 
      name: 'Mevalar', 
      icon: '🍎', 
      count: 6,
      description: 'Tabiiy mevalar'
    },
    { 
      name: 'Gʻalla', 
      icon: '🌾', 
      count: 6,
      description: 'Sifatli gʻalla'
    },
    { 
      name: 'Sut mahsulotlari', 
      icon: '🥛', 
      count: 3,
      description: 'Tabiiy sut mahsulotlari'
    },
    { 
      name: 'Goʻsht mahsulotlari', 
      icon: '🥩', 
      count: 6,
      description: 'Yangı goʻsht mahsulotlari'
    },
    { 
      name: 'Yongʻoqlar', 
      icon: '🥜', 
      count: 3,
      description: 'Quritilgan yongʻoqlar'
    },
    { 
      name: 'Asal mahsulotlari', 
      icon: '🍯', 
      count: 3,
      description: 'Tabiiy asal'
    }
  ];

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

  return (
    <div className="category-filter-container">
      {/* Main Category Filter */}
      <div className="category-filter-section">
        <div className="filter-header">
          <h3>Kategoriyalar</h3>
          <span className="filter-count">{getActiveFiltersCount()} ta filter qoʻllangan</span>
        </div>
        
        <div className="categories-grid">
          {categories.map(category => (
            <div
              key={category.name}
              className={`category-card ${selectedCategory === category.name ? 'active' : ''}`}
              onClick={() => onCategoryChange(category.name)}
            >
              <div className="category-icon">{category.icon}</div>
              <div className="category-info">
                <h4 className="category-name">{category.name}</h4>
                <p className="category-description">{category.description}</p>
                <span className="product-count">{category.count} mahsulot</span>
              </div>
              <div className="selection-indicator">
                {selectedCategory === category.name && '✓'}
              </div>
            </div>
          ))}
        </div>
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