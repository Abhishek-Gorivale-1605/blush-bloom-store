import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';

function Header() {
  const { itemCount } = useCart();
  return <header className="site-header">
    <Link to="/" className="logo"><span className="logo-mark">✦</span> Blush <span className="logo-dot">&amp; Bloom</span></Link>
    <nav><NavLink to="/">Home</NavLink><NavLink to="/products">Products</NavLink><NavLink to="/cart">🛒 Cart <span className="cart-count">{itemCount}</span></NavLink></nav>
    <Link to="/products" className="header-shop">Shop now ↗</Link>
  </header>;
}
export default Header;
