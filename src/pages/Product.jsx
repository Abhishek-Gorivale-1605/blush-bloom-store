import React, { useState } from 'react';
import products from '../products.js';
import ProductCard from '../components/ProductCard.jsx';

function Product() {
  const [category, setCategory] = useState('All Categories');
  const [maxPrice, setMaxPrice] = useState('2500');
  const [search, setSearch] = useState('');
  const categories = ['All Categories', ...new Set(products.map(product => product.category))];
  const shown = products.filter(product => (category === 'All Categories' || product.category === category) && product.price <= Number(maxPrice) 
  && product.name.toLowerCase().includes(search.toLowerCase()));
  return <main className="page">
    <div className="page-title">
      <p className="eyebrow">FIND YOUR FAVOURITES</p>
      <h1>All Products</h1>
      <p>Explore beauty, skincare and personal-care essentials.</p>
    </div>
    <div className="filters">
      <label>
        Category<select value={category} onChange={event => setCategory(event.target.value)}>
          {categories.map(item => <option key={item}>{item}</option>)}</select>
      </label>
      <label>Maximum Price<select value={maxPrice} onChange={event => setMaxPrice(event.target.value)}>
          <option value="2500">All Prices</option><option value="800">Under ₹800</option>
          <option value="1200">Under ₹1,200</option><option value="1700">Under ₹1,700</option></select>
      </label>
      <input className="search-input" placeholder="Search products..." value={search} onChange={event => setSearch(event.target.value)} aria-label="Search products" />
    </div>
    <p className="result-count">Showing {shown.length} products</p>
      {shown.length ? 
      <div className="product-grid">{shown.map(product => <ProductCard key={product.id} product={product} />)}</div> : 
    <div className="empty-state">No products found. Try changing your search or filters.</div>}
  </main>;
}
export default Product;
