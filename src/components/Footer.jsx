import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return <footer className="site-footer"><div><strong>Blush <span>&amp; Bloom</span></strong><p>Your one-stop shop for beauty and personal care.</p></div><div><strong>Quick Links</strong><Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/cart">Cart</Link></div><div><strong>Contact</strong><p>Email: hello@blushandbloom.example</p><p>Phone: +91 98765 43210</p></div><small>© 2026 Blush & Bloom. All rights reserved.</small></footer>;
}
export default Footer;
