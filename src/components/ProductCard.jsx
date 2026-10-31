import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';
import { money } from '../utils.js';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={event => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=max&w=800&q=85';
          }}
        />
      </Link>
      <div className="product-info">
        <Link to={`/products/${product.id}`} className="product-name">{product.name}</Link>
        <p className="product-category">{product.category}</p>
      </div>
      <div className="price-bar">
        <strong>{money(product.price)}</strong>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </article>
  );
}

export default ProductCard;
