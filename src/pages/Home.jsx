import React from 'react';
import { Link } from 'react-router-dom';
import products from '../products.js';
import ProductCard from '../components/ProductCard.jsx';

function Home() {
  const featured = products.slice(0, 6);
  return <main>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">BEAUTY · CARE · EVERYDAY</p>
        <h1>Your daily dose of <span>glow.</span></h1>
        <p>Discover beauty favourites and everyday essentials picked to make your routine feel a little more special.</p>
        <Link className="button" to="/products">Explore Products <span>→</span></Link>
        <div className="hero-note">
          <span>✓</span> Carefully picked essentials <span>·</span> Easy shopping
        </div>
      </div>
      <div className="hero-photo">
        <img src={products[1].image} alt="Beauty products" onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=max&w=800&q=85'; }} />
        <div className="hero-label">
          <small>THE BEAUTY EDIT</small>
          <strong>Little things.<br />Big confidence.</strong>
        </div>
        <span className="hero-circle" />
      </div>
    </section>
    <section className="section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">OUR COLLECTION</p>
          <h2>Featured Products</h2>
        </div>
        <Link className="text-link" to="/products">View All Products →</Link>
      </div>
      <div className="product-grid">
        {featured.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
      </section>
    <section className="benefits">
      <div><span>✦</span>
        <strong>Everyday favourites</strong>
        <p>Beauty basics for your routine.</p>
      </div>
      <div>
        <span>♡</span>
        <strong>Easy shopping</strong>
        <p>Simple, smooth and convenient.</p>
      </div>
      <div>
        <span>↗</span>
        <strong>Cash on Delivery</strong>
        <p>Pay when your order arrives.</p>
      </div>
    </section>
  </main>;
}
export default Home;
