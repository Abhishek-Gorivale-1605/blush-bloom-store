import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';
import { money } from '../utils.js';

function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', pin: '' });
  const [error, setError] = useState('');
  if (!cart.length) return <main className="page empty-cart"><h1>Your cart is empty</h1><Link className="button" to="/products">Shop Now</Link></main>;
  const delivery = subtotal >= 1500 ? 0 : 80;
  function handleChange(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  function handleSubmit(event) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Please enter a valid email address.');
    if (!/^\d{10}$/.test(form.phone)) return setError('Phone number must contain 10 digits.');
    if (!/^\d{6}$/.test(form.pin)) return setError('PIN code must contain 6 digits.');
    const order = { ...form, items: cart, subtotal, delivery, total: subtotal + delivery, orderId: `MS${Date.now().toString().slice(-6)}` };
    sessionStorage.setItem('blush-bloom-last-order', JSON.stringify(order)); clearCart(); navigate('/confirmation');
  }
  return <main className="page"><div className="page-title"><p className="eyebrow">ONE LAST STEP</p><h1>Checkout</h1><p>Enter your delivery details. Payment method: Cash on Delivery.</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={handleSubmit}><h2>Shipping Information</h2>{[['name','Full Name','text'],['email','Email Address','email'],['phone','Phone Number','tel'],['address','Street Address','text'],['city','City','text'],['pin','PIN Code','text']].map(([name,label,type]) => <label key={name}>{label}<input required name={name} type={type} value={form[name]} onChange={handleChange}/></label>)}<div className="payment-option"><strong>Payment Method</strong><label><input type="radio" checked readOnly/> Cash on Delivery (COD)</label><small>Pay when you receive your order.</small></div>{error && <p className="error-message">{error}</p>}<button className="button full-button" type="submit">Place Order · {money(subtotal + delivery)}</button></form><aside className="summary"><h2>Order Summary</h2>{cart.map(item => <p key={item.id}><span>{item.name} × {item.quantity}</span><span>{money(item.price * item.quantity)}</span></p>)}<p><span>Delivery</span><span>{delivery ? money(delivery) : 'FREE'}</span></p><div className="summary-total"><span>Total</span><strong>{money(subtotal + delivery)}</strong></div></aside></div></main>;
}

export default Checkout;
