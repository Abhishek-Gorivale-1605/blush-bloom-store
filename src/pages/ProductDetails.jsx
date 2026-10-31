import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import products from '../products.js';
import { useCart } from '../CartContext.jsx';
import { money } from '../utils.js';
import NotFound from './NotFound.jsx';

function ProductDetails() {
  const { productId } = useParams();
  const product = products.find(item => item.id === productId);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  if (!product) return <NotFound />;
  return <main className="page details-layout"><div className="details-image"><img src={product.image} alt={product.name} onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=max&w=800&q=85'; }}/></div><div className="details-copy"><p className="eyebrow">{product.category.toUpperCase()}</p><h1>{product.name}</h1><div className="rating">★★★★★ <span>(4.8 customer rating)</span></div><h2>{money(product.price)}</h2><p>{product.description}</p><p className="delivery-note">✓ Easy returns within 7 days</p><label className="quantity-label">Quantity <div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button onClick={() => setQuantity(Math.min(10, quantity + 1))}>+</button></div></label><button className="button add-large" onClick={() => { addToCart(product, quantity); navigate('/cart'); }}>Add to Cart</button><p className="back-link"><Link to="/products">← Back to all products</Link></p></div></main>;
}

export default ProductDetails;
