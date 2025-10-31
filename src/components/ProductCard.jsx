import React, { useState } from 'react';
import '../styles/ProductCard.css';

const ProductCard = ({ product, onAddToCart, showQuantity = false, initialQuantity = 0 }) => {
  const { id, name, price, image, category, unit, discount, isNew, isPopular, stock } = product;
  const [quantity, setQuantity] = useState(initialQuantity);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const hasDiscount = discount && discount > 0;
  const finalPrice = hasDiscount ? price * (1 - discount / 100) : price;
  const isOutOfStock = stock === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    onAddToCart?.(product, newQuantity);
  };

  const handleQuantityChange = (newQuantity) => {
    if (isOutOfStock) return;
    
    const validQuantity = Math.max(0, newQuantity);
    setQuantity(validQuantity);
    onAddToCart?.(product, validQuantity);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const getDefaultImage = () => {
    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjBGMEYwIi8+CjxwYXRoIGQ9Ik04MCA2MEgxMjBNODAgMTAwSDE0ME04MCAxNDBIMTQwIiBzdHJva2U9IiNDQ0NDQ0MiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxyZWN0IHg9IjYwIiB5PSI2MCIgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiByeD0iOCIgc3Ryb2tlPSIjREREREREIiBzdHJva2Utd2lkdGg9IjIiLz4KPC9zdmc+';
  };

  return (
    <div className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div className="product-image">
        <div className="image-container">
          <img 
            src={imageError ? getDefaultImage() : image} 
            alt={name}
            onLoad={handleImageLoad}
            onError={handleImageError}
            className={`product-img ${imageLoaded ? 'loaded' : 'loading'}`}
          />
          {!imageLoaded && !imageError && (
            <div className="image-skeleton"></div>
          )}
        </div>
        
        <div className="product-badges">
          <span className="category-badge">{category}</span>
          {isNew && <span className="new-badge">Yangi</span>}
          {isPopular && <span className="popular-badge">Mashhur</span>}
          {hasDiscount && <span className="discount-badge">-{discount}%</span>}
          {isOutOfStock && <span className="stock-badge">Tugagan</span>}
        </div>

        {!isOutOfStock && (
          <button 
            className={`quick-add-btn ${quantity > 0 ? 'added' : ''}`}
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            {quantity > 0 ? '✓' : '+'}
          </button>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name" title={name}>{name}</h3>
        
        <div className="product-pricing">
          {hasDiscount && (
            <div className="original-price">${price.toFixed(2)}</div>
          )}
          <div className="current-price">
            ${finalPrice.toFixed(2)} 
            <span className="price-unit">/{unit}</span>
          </div>
        </div>

        {showQuantity && !isOutOfStock && (
          <div className="quantity-controls">
            <button 
              className="quantity-btn minus"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity === 0}
            >
              -
            </button>
            <span className="quantity-display">{quantity}</span>
            <button 
              className="quantity-btn plus"
              onClick={() => handleQuantityChange(quantity + 1)}
            >
              +
            </button>
          </div>
        )}

        {!showQuantity && (
          <button 
            className={`add-to-cart-btn ${quantity > 0 ? 'in-cart' : ''} ${isOutOfStock ? 'out-of-stock' : ''}`}
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Tugagan' : quantity > 0 ? 'Savatga qo\'shildi' : 'Savatga qo\'shish'}
          </button>
        )}

        {stock > 0 && stock < 10 && (
          <div className="stock-info">
            Oxirgi {stock} ta qoldi
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;