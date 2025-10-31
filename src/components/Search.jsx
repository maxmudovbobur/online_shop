import React, { useState } from 'react';
import '../styles/Search.css';

const Search = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Mahsulot qidirish..."
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />
      <span className="search-icon">🔍</span>
    </div>
  );
};

export default Search;