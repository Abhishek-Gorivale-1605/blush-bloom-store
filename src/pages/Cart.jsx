import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';
import { money } from '../utils.js';

function Cart() {
  const { cart, updateQuantity, removeFromCart, subtotal } = useCart();
  const delivery = subtotal === 0 || subtotal >= 1500 ? 0 : 80;
  if (!cart.length) return <main className="page empty-cart"><div className="empty-icon">🛍️</div><h1>Your cart is empty</h1><p>Browse the collection and add your favourite products.</p><Link className="button" to="/products">Browse Products</Link></main>;
  return <main className="page"><div className="page-title"><p className="eyebrow">READY WHEN YOU ARE</p><h1>Shopping Cart</h1></div><div className="cart-layout"><section className="cart-items">{cart.map(item => <article className="cart-row" key={item.id}><Link to={`/products/${item.id}`} className="cart-image"><img src={item.image} alt={item.name} onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=max&w=800&q=85'; }}/></Link><div className="cart-product"><Link to={`/products/${item.id}`}>{item.name}</Link><p>{money(item.price)} each</p><button className="remove-link" onClick={() => removeFromCart(item.id)}>Remove</button></div><div className="cart-controls"><div className="quantity-control"><button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button></div><strong>{money(item.price * item.quantity)}</strong></div></article>)}</section><aside className="summary"><h2>Order Summary</h2><p><span>Subtotal</span><span>{money(subtotal)}</span></p><p><span>Delivery</span><span>{delivery === 0 ? 'FREE' : money(delivery)}</span></p><div className="summary-total"><span>Total</span><strong>{money(subtotal + delivery)}</strong></div><Link className="button full-button" to="/checkout">Proceed to Checkout →</Link><p className="hint">Free delivery on orders over ₹1,500.</p></aside></div></main>;
}

export default Cart;
