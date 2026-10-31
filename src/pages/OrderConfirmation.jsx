import React from 'react';
import { Link } from 'react-router-dom';
import { money } from '../utils.js';

function OrderConfirmation() {
  const order = JSON.parse(sessionStorage.getItem('blush-bloom-last-order') || 'null');
  if (!order) return <main className="page empty-cart"><h1>No recent order found</h1><Link className="button" to="/products">Return to Shop</Link></main>;
  return <main className="page confirmation"><div className="success-icon">✓</div><p className="eyebrow">ORDER CONFIRMED</p><h1>Thank you, {order.name.split(' ')[0]}!</h1><p>Your order has been placed successfully. Please pay by Cash on Delivery.</p><div className="order-card"><p><span>Order Reference</span><strong>{order.orderId}</strong></p><p><span>Deliver To</span><strong>{order.address}, {order.city} - {order.pin}</strong></p>{order.items.map(item => <p key={item.id}><span>{item.name} × {item.quantity}</span><span>{money(item.price * item.quantity)}</span></p>)}<p className="order-total"><span>Total Payable</span><strong>{money(order.total)}</strong></p></div><Link className="button" to="/products">Continue Shopping</Link></main>;
}

export default OrderConfirmation;
